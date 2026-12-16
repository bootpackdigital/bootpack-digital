<script lang="ts">
  import { PUBLIC_TURNSTILE_SITE_KEY } from '$app/env/public';
  import { onMount } from "svelte";

  let { theme = "light" }: { theme?: "light" | "dark" | "auto" } = $props();

  // Turnstile tokens are single-use and expire 300s after issue. Treat them as
  // stale a little early so a slow round trip doesn't push one past expiry.
  const TOKEN_MAX_AGE_MS = 270_000;

  let container: HTMLDivElement;
  let widgetId: string | undefined;
  let token = "";
  let issuedAt = 0;

  const clearToken = () => {
    token = "";
    issuedAt = 0;
  };

  /** Request a fresh token from the widget (e.g. after a failed submit). */
  export function reset() {
    clearToken();
    if (widgetId && window.turnstile) window.turnstile.reset(widgetId);
  }

  /**
   * Return the current token and mark it used, so it is never sent twice.
   * Returns "" when there is no usable token; an expired one triggers a reset.
   */
  export function consumeToken(): string {
    if (!token) return "";
    if (Date.now() - issuedAt > TOKEN_MAX_AGE_MS) {
      reset();
      return "";
    }
    const current = token;
    clearToken();
    return current;
  }

  // Render explicitly on mount rather than relying on Turnstile's implicit
  // auto-render. The api.js script only auto-renders `.cf-turnstile` elements
  // once when it first executes, and SvelteKit dedupes the `<svelte:head>`
  // script across pages — so on client-side navigation the widget on the
  // second page would never render. Explicit rendering ties the widget to
  // this component's lifecycle, so it works on every visit.
  onMount(() => {
    let pollId: ReturnType<typeof setInterval> | undefined;

    const render = () => {
      if (!window.turnstile || !container) return;
      widgetId = window.turnstile.render(container, {
        sitekey: PUBLIC_TURNSTILE_SITE_KEY,
        theme,
        "refresh-expired": "auto",
        "refresh-timeout": "auto",
        callback: (t: string) => {
          token = t;
          issuedAt = Date.now();
        },
        "expired-callback": clearToken,
        "timeout-callback": clearToken,
        "error-callback": clearToken,
      });
    };

    if (window.turnstile) {
      render();
    } else {
      // api.js loads async; wait for it to be ready before rendering.
      pollId = setInterval(() => {
        if (window.turnstile) {
          clearInterval(pollId);
          pollId = undefined;
          render();
        }
      }, 100);
    }

    return () => {
      if (pollId) clearInterval(pollId);
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
      widgetId = undefined;
      clearToken();
    };
  });
</script>

<svelte:head>
  <script
    src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    async
    defer
  ></script>
</svelte:head>

<div bind:this={container}></div>
