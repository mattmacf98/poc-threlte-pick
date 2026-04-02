import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-svelte'
import SceneInCanvas from './SceneInCanvas.svelte'

/** Viewport (client) coordinates → offset inside the canvas for Playwright `position`. */
function viewportToCanvasPosition(
	canvas: HTMLCanvasElement,
	viewport: { x: number; y: number }
): { x: number; y: number } {
	const rect = canvas.getBoundingClientRect()
	return {
		x: viewport.x - rect.left,
		y: viewport.y - rect.top
	}
}

test('mounts Scene inside Canvas', async () => {
	const screen = await render(SceneInCanvas)

	expect(screen.component).toBeDefined()

	const canvas = screen.container.querySelector('canvas')
	expect(canvas).not.toBeNull()
	if (!canvas) return

	const viewportPosition = screen.component.fakeClick(1)!
	const local = viewportToCanvasPosition(canvas, viewportPosition)

	await userEvent.click(canvas, {
		position: local
	})
})
