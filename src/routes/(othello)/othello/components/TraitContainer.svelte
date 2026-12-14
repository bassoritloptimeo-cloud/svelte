<script lang="ts">

	import Pawn from "./Pawn.svelte";

	interface Props {
		trait: number,

	}

	const {trait}: Props = $props();
	const nameTrait = $derived(trait === 1 ? "BLANCS" : "NOIRS");

</script>

<div class="trait-container">
	<p class="trait-id">TRAIT EN COURS</p>
	<div class="trait-child">
		<div class="pawn-element">
			<div class="pawn-trait-container">
				<Pawn color={trait === 1 ? "white" : "black"} />
			</div>
		</div>
		<p class="trait-text">
			C'est au tour des
			<br />
			<span class="variable-info">{nameTrait}</span>
		</p>
	</div>
</div>

<style>

	.trait-container {
		padding-top: var(--padding-container);
		padding-bottom: var(--padding-container);
		display: flex;
		flex-direction: column;
		align-items: center;
		background-color: black;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: var(--border-radius-container);
		width: 100%;
	}

	.trait-id {
		color: var(--color-text-inert);
		font-family: var(--font-family-trait);
		font-size: 0.8rem;
		font-weight: bold;
		margin: 0;
	}

	.trait-child {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: var(--gap-trait-child);
		border-radius: var(--border-radius-trait-child);
		border: 2px solid var(--border-color-trait-child);
		background: var(--gradient-background-trait-child);
		width: var(--width-trait-child);
		margin: var(--margin-trait-child);
		padding-left: var(--padding-left-trait-child);
	}

	.pawn-element {
		width: var(--width-pawn-trait);
		height: var(--height-pawn-trait);
	}

	.pawn-trait-container {
		position: absolute;
		width: var(--width-pawn-trait);
		height: var(--height-pawn-trait);
	}

	.trait-text {
		color: var(--color-text-inert);
	}

</style>
