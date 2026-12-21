<script lang="ts">
	import { onMoveClick } from "../code";


	interface Props {
		movesLettersSet: string[][];
	}

	const {movesLettersSet}: Props = $props();


</script>

<div class="container">
	<h1 class="title-list">JOURNAL DES COUPS</h1>
	<div class="container-list">
		<table>
			<thead>
				<tr>
					<th></th>
					<th class="black title-player">
						<p>Noirs</p>
					</th>
					<th class="white title-player">
						<p>Blancs</p>
					</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<td class="id"></td>
					<td class="move">
						<button onclick={() => onMoveClick(-1)}>E4, D5</button>
					</td>
					<td class="move">
						<button onclick={() => onMoveClick(-1)}>D4, E5</button>
					</td>
				</tr>
				{#each movesLettersSet as [blackMove, whiteMove] , i (i)}
					<tr>
						<td class="id">
							<p>{i + 1}</p>
						</td>
						<td class="move">
							<button onclick={() => onMoveClick(2 * i)}>{blackMove}</button>
						</td>
						<td class="move">
							{#if whiteMove}
								<button onclick={() => onMoveClick(2 * i + 1)}>{whiteMove}</button>
							{/if}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>

<style>

	p {
		margin: 0px;
		display: flex;
		justify-content: space-evenly;
	}

	button {
		display: flex;
		justify-content: space-evenly;
		width: 100%;
		background-color: rgb(0 0 0 / 0);
		color: white;
		border: none;
		border-radius: 6px;
	}

	button:hover {
		background-color: rgb(255 255 255 / 30%);
	}

	table {
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;
	}

	thead > tr {
		position: sticky;
		top: 0;
		z-index: 2;
		background-color: black;
	}

	tbody > tr:first-child td {
		border-top: none;
	}
	
	td, th {
		color: white;
	}

	.move {
		background-color: rgb(255 255 255 / 15%);
	}

	.black {
		border-right: 2px solid white;
	}

	.white {
		border-left: 2px solid white;
	}

	.title-player {
		padding-top: 10px;
		padding-bottom: 10px;
		border-bottom: 3px solid white;
		font-size: 1.2rem;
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
		position: relative;
		height: 20rem;
		overflow-y: auto;
		background-color: black;
		border: 1px solid rgb(255 255 255 / 15%);
		border-radius: var(--border-radius-container);
		padding: 0px 0px 10px 0px;
		width: 100%;
	}

	.title-list {
		color: white;
		font-family: var(--font-family-trait);
		font-size: 1rem;
		font-weight: bold;
		margin: 10px;
	}

</style>
