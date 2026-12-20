<script>
	import {state$} from "../code";
	import PanelPresentation from "./PanelPresentation.svelte";
	import TraitContainer from "./TraitContainer.svelte";
	import PlayerInfo from "./PlayerInfo.svelte";
	import ProgressBar from "./ProgressBar.svelte";
	import MoveList from "./MoveList.svelte";

	const {trait, nbWhite, nbBlack, movesLettersSet} = $derived($state$);
	const somme = $derived(nbWhite + nbBlack);
</script>

<div class="panel">
	<PanelPresentation somme={somme} />
	<TraitContainer trait={trait} />
	<PlayerInfo nbWhite={nbWhite} nbBlack={nbBlack} trait={trait} />
	<ProgressBar nbWhite={nbWhite} nbBlack={nbBlack} />
	<MoveList movesLettersSet={movesLettersSet} />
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

	:global(.variable-info) {
		font-weight: 700;
		font-size: var(--font-size-title-name);
		font-family: var(--font-family-trait);
		color: white;
	}

</style>
