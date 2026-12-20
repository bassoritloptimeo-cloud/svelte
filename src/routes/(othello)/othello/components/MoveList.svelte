<script lang="ts">

	interface Props {
		movesLetters: string[];
	}

	const {movesLetters}: Props = $props();

</script>

<div class="container">
	<h1 class="title-list">JOURNAL DES COUPS</h1>
	<div class="container-list">
		<div class="titles-column">
			<div class="players black">
				<h2>Black</h2>
			</div>
			<div class="players white">
				<h2>White</h2>
			</div>
		</div>

		

		<div class="list">
			{#each movesLetters as movesLetter, i (i)}
				<div class="move">
					<button>
						<p>{movesLetter}</p>
					</button>
				</div>
			{/each}
		</div>
	</div>
</div>

<style>

	.move {
		display: flex;
		flex-direction: column;
		align-items: center;
		background-color: black;
	}

	.titles-column{
		display: grid;
		grid-template-columns: 1fr 1fr;
		background-color: white;
		width: 100%;
		gap: 2px;
		border-bottom: 3px solid white;
	}

	.white {
		border-right: 2px;
	}
	.black {
		border-left: 2px;
	}

	.players {
		display: flex;
		flex-direction: column;
		align-items: center;
		background-color: black;
		border-bottom: 2px;
	}

	.container {
		display: flex;
		flex-direction: column;
		padding-top: var(--padding-container);
		padding-bottom: var(--padding-container);
		align-items: center;
		border-top: var(--dividing-line);
		margin-top: var(--margin-top-space-element);
	}

	.container-list {
		height: 20rem;
		overflow-y: auto;
		background-color: black;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: var(--border-radius-container);
		padding: 10px 0px 10px 0px;
		width: 100%;
	}

	.list {
		display: grid;
		grid-template-columns: 1fr 1fr;
		width: 100%;
	}

	.title-list {
		color: white;
		font-family: var(--font-family-trait);
		font-size: 1rem;
		font-weight: bold;
		margin: 10px;
	}

	h2 {
		color: white;
		font-size: 1rem;
	}

	p {
		color: white;
		margin: 2px
	}

	


</style>
