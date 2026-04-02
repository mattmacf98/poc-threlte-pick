<script lang="ts">
	import { Canvas } from '@threlte/core';
	import ThrelteExporter from './ThrelteExporter.svelte';
	let threlteExporter = $state<ThrelteExporter | undefined>();


	let { children } = $props();

	export function getMeshCanvasPositionByName(name: string): { x: number; y: number } | undefined {
		return threlteExporter?.getMeshCanvasPositionByName(name);
	}
</script>

<Canvas>
	<ThrelteExporter bind:this={threlteExporter}>
		{@render children()}
	</ThrelteExporter>
</Canvas>
