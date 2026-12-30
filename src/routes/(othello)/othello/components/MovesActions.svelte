<script>
	import {column$, row$, state$} from "../code";
	const movesLettersSet = $derived($state$.movesLettersSet);

</script>

<div class="font">
	<button>Aller à {`${movesLettersSet.length ? movesLettersSet[$row$][$column$] : ""}`}</button>
	<button>Supprimer à partir d'ici</button>
</div>

<style>
	.font {
		position: fixed;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-evenly;
		background-color: #1b1a18;
		width: 15rem;
		aspect-ratio: 3;
		border-radius: 20px;
		border: 3px solid var(--border-color-trait-child);
	}

	button {
		background-color: black;
		padding: 5px;
		border-radius: 8px;
		color: white;
		box-shadow: 5px 5px 0 0 rgb(0 0 0);
	}

	button:hover {
		background-color: rgb(90 89 89);
	}

	button:active {
		box-shadow: none;
	}
</style>
