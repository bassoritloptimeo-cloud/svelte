<script lang="ts">

	interface Props {
		nbWhite: number;
		nbBlack: number;
	}

	const {nbWhite, nbBlack}: Props = $props();
	const somme = $derived(nbWhite + nbBlack);

</script>

<div class="progress-bar-container">
	<div class="progress-bar-infos">
		<span class="color-text">{"Noir " + Math.round((nbBlack / somme) * 100) + "%"}</span>
		<span class="color-text">{"Blanc " + Math.round((nbWhite / somme) * 100) + "%"}</span>
	</div>
	<progress id="file" max={nbBlack + nbWhite} value={nbBlack}></progress>
</div>

<style>

	.progress-bar-infos {
		display: flex;
		justify-content: space-evenly;
	}

	.progress-bar-container {
		display: flex;
		flex-direction: column;
		margin-top: var(--margin-top-space-element);
		width: 100%;
	}

	progress {
		width: 100%;
		accent-color: black;
	}

	.color-text {
		color: var(--color-text-inert);
		font-family: var(--font-family-trait);
		font-size: 0.9rem;
	}

	span {
		color: white;
	}

</style>
