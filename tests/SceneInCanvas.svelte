<script lang="ts">
	import { Canvas } from '@threlte/core';
	import Scene from '../src/lib/Scene.svelte';

	let scene = $state<{ fakeClick: (index: number) => { x: number; y: number } | undefined } | undefined>();

	export function fakeClick(index: number): { x: number; y: number } | undefined {
		return scene?.fakeClick(index);
	}
</script>

<Canvas>
	<Scene bind:this={scene} />
</Canvas>