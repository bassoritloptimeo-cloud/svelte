<script>
	import {state$} from "../code";
	import Pawn from "./Pawn.svelte";
	import PanelPresentation from "./PanelPresentation.svelte";
	import TraitContainer from "./TraitContainer.svelte";

	const {trait, nbWhite, nbBlack} = $derived($state$);
	const somme = $derived(nbWhite + nbBlack);
</script>

<div class="panel">
	<PanelPresentation somme={somme} />
	<TraitContainer trait={trait} />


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
	<div class="progress-bar-container">
		<div class="progress-bar-infos">
			<span class="color-text">{"Noir " + Math.round((nbBlack / somme) * 100) + "%"}</span>
			<span class="color-text">{"Blanc " + Math.round((nbWhite / somme) * 100) + "%"}</span>
		</div>
		<progress id="file" max={nbBlack + nbWhite} value={nbBlack}></progress>
	</div>
</div>

<style>
	.panel {
		top: 7.5vh;
		position: absolute;
		width: 20%;
		display: flex;
		flex-direction: column;
		height: calc(var(--board-size) + 7 * var(--line-gap));
		background:
			linear-gradient(215deg, #3f2813, #1c1917, #1c1917), var(--color-gradiant-background);
		border: var(--border-panel);
		border-radius: 1.5rem;
		padding: var(--padding-height-panel) var(--padding-width-panel) var(--padding-height-panel)
			var(--padding-width-panel);
		box-shadow: var(--box-shadow-panel);
	}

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

	.black-part {
		background-color: black;
	}

	.white-part {
		background-color: white;
	}

	.is-the-number-in-trait {
		color: rgb(252 211 77 / var(--tw-text-opacity, 1));
	}

	.is-the-not-number-in-trait {
		color: white;
	}

	.is-the-player-in-trait {
		border: 2px solid var(--border-color-trait-child);
	}

	.is-not-the-player-in-trait {
		border: 1px solid rgb(255 255 255 / 15%);
	}

	.players-info {
		display: grid;
		grid-template-columns: 1fr 1fr;
		margin-top: var(--margin-top-space-element);
		width: 100%;
		gap: var(--gap-info);
	}

	.number-point {
		display: flex;
		flex-direction: column;
		align-items: center;
		color: var(--color-text-inert);
	}

	.black-player {
		padding: var(--padding-container);
		display: grid;
		place-items: center;
		grid-template-columns: 1fr 2fr;
		border-radius: var(--border-radius-container);
	}

	.pawn-value-container {
		position: absolute;
		width: var(--width-pawn-value);
		height: var(--height-pawn-value);
	}

	

	.pawn-element-value {
		width: var(--width-pawn-value);
		height: var(--height-pawn-value);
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
