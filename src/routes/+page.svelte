<script lang="ts">
	import { Canvas } from '@threlte/core';
	import Scene from '$lib/Scene.svelte';

	let scene = $state<{ fakeClick: (index: number) => { x: number; y: number } | undefined } | undefined>();
	let dotPosition = $state<{ x: number; y: number } | null>(null);
</script>

<div class="relative h-screen w-full overflow-hidden">
	<div
		class="absolute inset-0"
		onclick={(e) => {
			dotPosition = { x: e.clientX, y: e.clientY };
		}}
	>
		<Canvas>
			<Scene bind:this={scene} />
		</Canvas>
	</div>

	<div
		class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2"
	>
		<div
			class="pointer-events-auto flex gap-2"
			onclick={(e) => e.stopPropagation()}
		>
			<button type="button" onclick={() => { const pos = scene?.fakeClick(0); if (pos) dotPosition = pos; }}>Click 0</button>
			<button type="button" onclick={() => { const pos = scene?.fakeClick(1); if (pos) dotPosition = pos; }}>Click 1</button>
			<button type="button" onclick={() => { const pos = scene?.fakeClick(2); if (pos) dotPosition = pos; }}>Click 2</button>
		</div>
	</div>

	{#if dotPosition}
		<div
			class="pointer-events-none fixed z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500"
			style="left: {dotPosition.x}px; top: {dotPosition.y}px;"
		></div>
	{/if}
</div>
