<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { interactivity } from '@threlte/extras';
	import { Spring } from 'svelte/motion';
	import { Mesh, Camera, Vector3 } from 'three';
	import {useThrelte} from '@threlte/core';

	const { camera, canvas } = useThrelte();

	const positions: [number, number, number][] = [
		[-3, 0, 0],
		[0, 0, 0],
		[3, 0, 0]
	];

	/** One entry per cube; filled by `bind:ref` on each `<T.Mesh>`. */
	let meshRefs = $state<(Mesh | undefined)[]>(
		Array.from({ length: positions.length }, () => undefined)
	);

	const getClickPosition = (mesh: Mesh, camera: Camera, canvas: HTMLCanvasElement) => {
		const vector = new Vector3();
		//TODO: filter out meshes that are not in camera frustum

		mesh.getWorldPosition(vector);
		vector.project(camera);

		const rect = canvas.getBoundingClientRect();

		return {
			x: rect.left + (vector.x + 1) / 2 * rect.width,
			y: rect.top + (-vector.y + 1) / 2 * rect.height
		};
	}

	let selectedIndex = $state(-1);

	interactivity()
	const scale = new Spring(1)
	let rotation = $state(0)
	useTask((delta) => {
		rotation += delta
	})


	export function fakeClick(index: number): { x: number; y: number } | undefined {
		const mesh = meshRefs[index];
		if (!mesh) return;
		return getClickPosition(mesh, camera.current, canvas);
	}

</script>

<!-- Camera -->
<T.PerspectiveCamera makeDefault position={[0, 2, 8]} lookAt={[0, 0, 0]} fov={50} />

<!-- Lighting -->
<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} />

<!-- Three cubes side by side -->
{#each positions as position, i (i)}
	<T.Mesh
		bind:ref={meshRefs[i]}
		{position}
		rotation.y={rotation}
		scale={scale.current}
		onclick={() => selectedIndex = i}
	>
		<T.BoxGeometry args={[1, 1, 1]} />
		<T.MeshStandardMaterial color={selectedIndex === i ? 0x00ff00 : 0x888888} />
	</T.Mesh>
{/each}
