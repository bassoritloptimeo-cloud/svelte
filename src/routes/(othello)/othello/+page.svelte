<script lang="ts">
	import Board from "./components/Board.svelte";
	import "./othello.css";
	import Panel from "./components/Panel.svelte";
	import {onKeyDown} from "./code";
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="board-parent" onkeydown={onKeyDown}>
	<div class="left">
		<Panel />
	</div>
	<div>
		<Board />
	</div>
	<div class="right"></div>
</div>

<style>
	.board-parent {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		flex-direction: column;
		justify-content: space-evenly;
		align-items: center;
		width: 100vw;
		height: 100vh;
		background: var(--color-gradiant-background);
	}

	.left {
		display: flex;
		justify-content: right;
		padding-right: 1rem;
	}
</style>
