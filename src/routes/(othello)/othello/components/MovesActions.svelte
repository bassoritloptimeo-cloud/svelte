<script lang="ts">
	import {column$, inMoveVariation$, moves$, onMoveClick, row$, state$, supprClick} from "../code";
	const movesLetterPairs = $derived($state$.movesLetterPairs);
	const target = $derived(movesLetterPairs?.[$row$]?.[$column$] ?? "");
	const id = $derived(2 * $row$ + $column$);

	// svelte-ignore non_reactive_update
	let menu: HTMLElement;

	function onClick(isMove: boolean, id: number) {
		const popover = menu?.closest<HTMLElement>("[popover]");
		const inVariation = inMoveVariation$();
		if (popover?.matches(":popover-open")) {
			popover.hidePopover();
		}
		if (isMove) {
			onMoveClick(id);
		} else {
			supprClick(id);
		}

		if (inVariation) {
			onMoveClick(moves$().length - 1);
		}
	}
</script>

{#if movesLetterPairs.length}
	<div class="container" bind:this={menu}>
		<div class="title-container">
			<h1 class="title">{`${$row$ + 1}. ${target}`}</h1>
		</div>
		<div class="button-container">
			<button onclick={() => onClick(true, id)}
				>Aller à
				<span class="move">{`${$row$ + 1}. ${target}`}</span>
			</button>
			<button class="button-bottom" onclick={() => onClick(false, id)}
				>Supprimer à partir d'ici</button
			>
		</div>
	</div>
{/if}

<style>
	.container {
		position: fixed;
		background-color: #1b1a18;
		width: 20rem;
		aspect-ratio: 3;
		border-radius: 20px;
		border: 3px solid var(--border-color-trait-child);
	}

	.button-container {
		height: 70%;
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: space-evenly;
	}

	.move {
		font-weight: bold;
		color: rgb(214, 147, 21);
	}

	.title-container {
		width: 100%;
		height: 30%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(45deg, #363634, #474644, #635e55);
		border-radius: 17px 17px 0px 0px;
	}

	.title {
		font-weight: 900;
		font-size: 1.2rem;
		color: white;
	}

	.button-bottom {
		border-radius: 0px 0px 17px 17px;
	}

	button {
		background-color: rgb(0 0 0 / 0);
		padding: 5px;
		color: white;
		border: none;
		height: 50%;
	}

	button:hover {
		background-color: rgb(71, 67, 67);
	}
</style>
