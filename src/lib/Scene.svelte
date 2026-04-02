<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { MeshStandardMaterial, BoxGeometry, Raycaster, Vector2, type Mesh } from 'three';
	import { onMount } from 'svelte';

	const { camera, renderer } = useThrelte();

	const geometry = new BoxGeometry(1, 1, 1);
	const positions: [number, number, number][] = [
		[-2.5, 0, 0],
		[0, 0, 0],
		[2.5, 0, 0]
	];

	const materials = positions.map(() => new MeshStandardMaterial({ color: 0x888888 }));
	let meshes: (Mesh | undefined)[] = $state(positions.map(() => undefined));
	let selectedIndex = $state<number | null>(null);

	const raycaster = new Raycaster();
	const pointer = new Vector2();

	onMount(() => {
		const canvas = renderer.current.domElement;

		function onClick(event: MouseEvent) {
			const rect = canvas.getBoundingClientRect();
			pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
			pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

			raycaster.setFromCamera(pointer, camera.current);
			const validMeshes = meshes.filter((m): m is Mesh => m != null);
			const intersects = raycaster.intersectObjects(validMeshes);

			const clickedObject = intersects[0]?.object ?? null;
			const newSelected = clickedObject ? meshes.findIndex((m) => m === clickedObject) : null;
			const resolved = newSelected != null && newSelected >= 0 ? newSelected : null;

			if (resolved === selectedIndex) return;

			if (selectedIndex !== null) materials[selectedIndex].color.setHex(0x888888);
			if (resolved !== null) materials[resolved].color.setHex(0xff0000);
			selectedIndex = resolved;
		}

		canvas.addEventListener('click', onClick);
		return () => canvas.removeEventListener('click', onClick);
	});
</script>

<!-- Camera -->
<T.PerspectiveCamera makeDefault position={[0, 2, 8]} lookAt={[0, 0, 0]} fov={50} />

<!-- Lighting -->
<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} />

<!-- Three cubes side by side -->
{#each positions as position, i}
	<T.Mesh {geometry} material={materials[i]} {position} bind:ref={meshes[i]} />
{/each}
