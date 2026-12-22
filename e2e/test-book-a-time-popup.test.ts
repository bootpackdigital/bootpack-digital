import { expect, test } from '@playwright/test';

test('Book a time opens the BookAMeetingTime popup modal', async ({ page }) => {
	const cspErrors: string[] = [];
	page.on('console', (msg) => {
		if (msg.type() === 'error' && msg.text().includes('Content Security Policy')) {
			cspErrors.push(msg.text());
		}
	});

	await page.goto('/contact');

	const bookLink = page.getByRole('link', { name: 'Book a time' });
	await expect(bookLink).toBeVisible();
	await expect(bookLink).toHaveAttribute(
		'data-bookameetingtime-popup',
		'https://bookameetingtime.com/embed/michael-bonner/bootpack-project-discussion-198efa'
	);

	// Wait for the async embed script to register its global API
	await page.waitForFunction(() => 'BookAMeetingTime' in window);

	await bookLink.click();

	const dialog = page.getByRole('dialog', { name: 'Book Bootpack Project Discussion' });
	await expect(dialog).toBeVisible();

	const iframe = dialog.locator('iframe[data-bookameetingtime-modal-frame="true"]');
	await expect(iframe).toHaveAttribute(
		'src',
		'https://bookameetingtime.com/embed/michael-bonner/bootpack-project-discussion-198efa'
	);

	// Should stay on /contact rather than navigating away
	await expect(page).toHaveURL(/\/contact$/);
	expect(cspErrors).toEqual([]);

	// Close the modal
	await dialog.getByRole('button', { name: 'Close booking dialog' }).click();
	await expect(dialog).toBeHidden();
});
