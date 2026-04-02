<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { interactivity } from '@threlte/extras';
	import { Spring } from 'svelte/motion';

	const positions: [number, number, number][] = [
		[-3, 0, 0],
		[0, 0, 0],
		[3, 0, 0]
	];

	let selectedIndex = $state(-1);

	interactivity()
	const scale = new Spring(1)
	let rotation = $state(0)
	useTask((delta) => {
		rotation += delta
	})

</script>

<!-- Camera -->
<T.PerspectiveCamera makeDefault position={[0, 2, 8]} lookAt={[0, 0, 0]} fov={50} />

<!-- Lighting -->
<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} />

<!-- Three cubes side by side -->
{#each positions as position, i (i)}
	<T.Mesh
		{position}
		rotation.y={rotation}
		scale={scale.current}
		onclick={() => selectedIndex = i}
	>
		<T.BoxGeometry args={[1, 1, 1]} />
		<T.MeshStandardMaterial color={selectedIndex === i ? 0x00ff00 : 0x888888} />
	</T.Mesh>
{/each}
