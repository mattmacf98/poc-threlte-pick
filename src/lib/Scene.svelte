<script lang="ts">
	import { T } from '@threlte/core';
	import { interactivity } from '@threlte/extras';
	import { Spring } from 'svelte/motion';
	import { Mesh } from 'three';

	const positions: [number, number, number][] = [
		[-3, 0, 0],
		[0, 0, 0],
		[3, 0, 0]
	];

	/** One entry per cube; filled by `bind:ref` on each `<T.Mesh>`. */
	let meshRefs = $state<(Mesh | undefined)[]>(
		Array.from({ length: positions.length }, () => undefined)
	);

	let selectedIndex = $state(-1);

	interactivity()
	const scale = new Spring(1)

</script>

<!-- Camera -->
<T.PerspectiveCamera makeDefault position={[0, 2, 8]} lookAt={[0, 0, 0]} fov={50} />

<!-- Lighting -->
<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} />

<!-- Three cubes side by side -->
{#each positions as position, i (i)}
	<T.Mesh
		name={`cube-${i}`}
		bind:ref={meshRefs[i]}
		{position}
		scale={scale.current}
		onclick={() => selectedIndex = i}
	>
		<T.BoxGeometry args={[1, 1, 1]} />
		<T.MeshStandardMaterial color={selectedIndex === i ? 0x00ff00 : 0x888888} />
	</T.Mesh>
{/each}
