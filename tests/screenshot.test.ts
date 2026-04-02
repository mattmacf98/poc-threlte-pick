import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import SceneInCanvas from './Fixture.svelte'

test('mounts Scene inside Canvas', async () => {
	const screen = await render(SceneInCanvas)

	expect(screen.component).toBeDefined()

	const canvas = screen.container.querySelector('canvas')
	expect(canvas).not.toBeNull()
	if (!canvas) return

	for (let i = 0; i < 3; i++) {
		const canvasPosition = screen.component.getSceneWrapper()?.getMeshCanvasPositionByName(`cube-${i}`)
		await userEvent.click(canvas, {
			position: canvasPosition
		})
		await page.screenshot({
			element: canvas,
			path: `screenshots/selected-cube-${i}.png`, // relative to this test file
		})
	}
})
