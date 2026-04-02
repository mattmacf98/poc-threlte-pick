import { test, expect } from '@playwright/test';
import { existsSync } from 'fs';
import path from 'path';

test('screenshots the Threlte 3-cube scene', async ({ page }) => {
	await page.goto('/');

	// Wait for the canvas element to appear
	await page.waitForSelector('canvas');

	// Give Three.js/Threlte time to complete the first render pass
	await page.waitForTimeout(1000);

	const screenshotPath = path.join(process.cwd(), 'tests', 'screenshots', 'scene.png');

	await page.screenshot({ path: screenshotPath, fullPage: true });

	expect(existsSync(screenshotPath)).toBe(true);
});
