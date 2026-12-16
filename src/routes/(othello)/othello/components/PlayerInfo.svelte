<script lang="ts">
	import Pawn from "./Pawn.svelte";

	interface Props {
		nbWhite: number;
		nbBlack: number;
		trait: number;
	}

	const {nbWhite, nbBlack, trait}: Props = $props();

</script>

<div class="players-info">
	<div
		class={"black-player " +
			(trait === 1 ? "is-not-the-player-in-trait" : "is-the-player-in-trait")}
	>
		<div class="pawn-element-value">
			<div class="pawn-value-container">
				<Pawn color="black" />
			</div>
		</div>
		<div>
			<p class="number-point">
				<span
					class={"variable-info " +
						(trait === 1 ? "is-not-the-number-in-trait" : "is-the-number-in-trait")}
					>{nbBlack}</span
				>
				<br />
				PIONS
			</p>
		</div>
	</div>
	<div
		class={"black-player " +
			(trait === 1 ? "is-the-player-in-trait" : "is-not-the-player-in-trait")}
	>
		<div class="pawn-element-value">
			<div class="pawn-value-container">
				<Pawn color="white" />
			</div>
		</div>
		<div>
			<p class="number-point">
				<span
					class={"variable-info " +
						(trait === 1 ? "is-the-number-in-trait" : "is-not-the-number-in-trait")}
					>{nbWhite}</span
				>
				<br />
				PIONS
			</p>
		</div>
	</div>
</div>

<style>

	.players-info {
		display: grid;
		grid-template-columns: 1fr 1fr;
		margin-top: var(--margin-top-space-element);
		width: 100%;
		gap: var(--gap-info);
	}

	.black-player {
		padding: var(--padding-container);
		display: grid;
		place-items: center;
		grid-template-columns: 1fr 2fr;
		border-radius: var(--border-radius-container);
	}

	.is-not-the-player-in-trait {
		border: 1px solid rgb(255 255 255 / 15%);
	}

	.is-the-player-in-trait {
		border: 2px solid var(--border-color-trait-child);
	}

	.pawn-element-value {
		width: var(--width-pawn-value);
		height: var(--height-pawn-value);
	}

	.pawn-value-container {
		position: absolute;
		width: var(--width-pawn-value);
		height: var(--height-pawn-value);
	}

	.number-point {
		display: flex;
		flex-direction: column;
		align-items: center;
		color: var(--color-text-inert);
	}

</style>
