import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: 'tests',
	use: {
		baseURL: 'http://localhost:5173',
		browserName: 'chromium',
		launchOptions: {
			// SwiftShader provides software-rendered WebGL so Three.js works in headless CI
			args: ['--use-gl=swiftshader']
		}
	},
	webServer: {
		command: 'npm run dev',
		url: 'http://localhost:5173',
		reuseExistingServer: !process.env.CI,
		timeout: 30_000
	}
});
