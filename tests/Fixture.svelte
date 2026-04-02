<script lang="ts">
	import SceneWrapper from '../src/lib/SceneWrapper.svelte';
	import Scene from '../src/lib/Scene.svelte';
	let sceneWrapper = $state<SceneWrapper | undefined>();

	export function getSceneWrapper(): SceneWrapper | undefined {
		return sceneWrapper;
	}
</script>

<SceneWrapper bind:this={sceneWrapper}>
	<Scene />
</SceneWrapper>