<script lang="ts">
    import { useThrelte } from '@threlte/core';
    import { Mesh, Vector3 } from 'three';

    const { camera, canvas, scene } = useThrelte();

    let { children } = $props();

    function viewportToCanvasPosition(
        viewport: { x: number; y: number }
    ): { x: number; y: number } {
        const rect = canvas.getBoundingClientRect()
        return {
            x: viewport.x - rect.left,
            y: viewport.y - rect.top
        }
    }

    export function getMeshCanvasPositionByName(name: string): { x: number; y: number } | undefined {
		const mesh = scene.children.find(child => child instanceof Mesh && child.name === name) as Mesh;
		if (!mesh) return undefined;

		const vector = new Vector3();
		//TODO: filter out meshes that are not in camera frustum

		mesh.getWorldPosition(vector);
		vector.project(camera.current);

		const rect = canvas.getBoundingClientRect();

        const x = rect.left + (vector.x + 1) / 2 * rect.width;
        const y = rect.top + (-vector.y + 1) / 2 * rect.height;

		return viewportToCanvasPosition({ x, y });
	}

</script>

{@render children()}