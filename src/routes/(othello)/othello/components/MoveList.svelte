<script lang="ts">
	import type {MoveMemory} from "../code";

	interface Props {
		moves: MoveMemory[];
	}

	const {moves}: Props = $props();

</script>

<div class="container">
	<p class="title-list">JOURNAL DES COUPS</p>
</div>

<style>

	.container {
		display: grid;
		grid-template-columns: 1fr 1fr;
		margin-bottom: var(--margin-top-space-element);
		width: 100%;

		padding-top: var(--padding-container);
		padding-bottom: var(--padding-container);
		align-items: center;
		background-color: black;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: var(--border-radius-container);
		width: 100%;


	}

	.title-list {
		color: white;
		font-family: var(--font-family-trait);
		font-size: 1rem;
		font-weight: bold;
		margin: 0;
	}

</style>
