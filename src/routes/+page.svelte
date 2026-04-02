<script lang="ts">
	import { Canvas } from '@threlte/core';
	import Scene from '$lib/Scene.svelte';

	let scene = $state<{ fakeClick: (index: number) => void } | undefined>();
</script>

<div class="relative h-screen w-full overflow-hidden">
	<Canvas>
		<Scene bind:this={scene} />
	</Canvas>

	<div
		class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-2"
	>
		<div class="pointer-events-auto flex gap-2">
			<button type="button" onclick={() => scene?.fakeClick(0)}>Click 0</button>
			<button type="button" onclick={() => scene?.fakeClick(1)}>Click 1</button>
			<button type="button" onclick={() => scene?.fakeClick(2)}>Click 2</button>
		</div>
	</div>
</div>
