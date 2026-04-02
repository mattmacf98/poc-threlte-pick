<script lang="ts">
	import { T } from '@threlte/core';
	import { MeshStandardMaterial, BoxGeometry } from 'three';

	const geometry = new BoxGeometry(1, 1, 1);
	const material = new MeshStandardMaterial({ color: 0x888888 });
	const positions: [number, number, number][] = [
		[-2.5, 0, 0],
		[0, 0, 0],
		[2.5, 0, 0]
	];
</script>

<!-- Camera -->
<T.PerspectiveCamera makeDefault position={[0, 2, 8]} lookAt={[0, 0, 0]} fov={50} />

<!-- Lighting -->
<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} />

<!-- Three cubes side by side -->
{#each positions as position}
	<T.Mesh {geometry} {material} {position} />
{/each}
