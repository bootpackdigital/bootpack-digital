// Applies pending Drizzle migrations on container boot, before server.js binds.
//
// This replaces `drizzle-kit migrate` in `start` for two reasons seen in the
// production logs:
//   1. When Postgres is unreachable, drizzle-kit exits 1 without printing why,
//      so a crash loop shows nothing but `script "db:migrate" exited with code 1`.
//   2. During a Postgres restart (e.g. an image upgrade) the app container
//      crash-looped every few seconds until the database came back.
//
// Here connection failures are retried for a bounded window with the real
// error logged, and any other failure (a bad migration) exits non-zero
// immediately so Dokploy keeps the previous container serving.
//
// Uses the same tracking table as drizzle-kit (drizzle.__drizzle_migrations),
// so `bun run db:migrate` locally and this script stay interchangeable.
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';

const MAX_WAIT_MS = 90_000;
const RETRY_DELAY_MS = 3_000;

// postgres.js error codes / Node socket errors that mean "database not up yet".
const TRANSIENT_CODES = new Set([
	'ECONNREFUSED',
	'ECONNRESET',
	'ENOTFOUND',
	'EAI_AGAIN',
	'ETIMEDOUT',
	'CONNECT_TIMEOUT',
	'CONNECTION_CLOSED',
	'CONNECTION_ENDED',
	'CONNECTION_DESTROYED',
	'57P03' // cannot_connect_now: the database system is starting up
]);

// drizzle-orm wraps driver errors in DrizzleQueryError ("Failed query: ..."),
// which hides the code and message that say why; unwrap to the root cause.
function rootCause(err: unknown): unknown {
	let current = err;
	while (current instanceof Error && current.cause !== undefined) current = current.cause;
	return current;
}

function describe(err: unknown): string {
	const root = rootCause(err);
	if (root instanceof Error) {
		const code = (root as { code?: unknown }).code;
		return typeof code === 'string' ? `${code}: ${root.message}` : root.message;
	}
	return String(root);
}

function isTransient(err: unknown): boolean {
	const code = (rootCause(err) as { code?: unknown } | null)?.code;
	return typeof code === 'string' && TRANSIENT_CODES.has(code);
}

const url = process.env.DATABASE_URL;
if (!url) {
	console.error('[migrate] DATABASE_URL is not set');
	process.exit(1);
}

const deadline = Date.now() + MAX_WAIT_MS;

for (let attempt = 1; ; attempt++) {
	// onnotice: silence "schema drizzle already exists, skipping" NOTICE dumps.
	const client = postgres(url, { max: 1, connect_timeout: 10, onnotice: () => {} });
	try {
		await migrate(drizzle(client), { migrationsFolder: './drizzle' });
		console.log('[migrate] migrations applied');
		await client.end();
		process.exit(0);
	} catch (err) {
		await client.end({ timeout: 1 }).catch(() => {});
		if (isTransient(err) && Date.now() + RETRY_DELAY_MS < deadline) {
			console.warn(
				`[migrate] database not reachable (attempt ${attempt}): ${describe(err)}; retrying in ${RETRY_DELAY_MS / 1000}s`
			);
			await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
			continue;
		}
		console.error(`[migrate] failed: ${describe(err)}`);
		process.exit(1);
	}
}
