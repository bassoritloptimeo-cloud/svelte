<script lang="ts">

	interface Props {
		somme: number;
	}

	const {somme}: Props = $props();

</script>

<div class="container">
	<h1 class="info">JEU EN COURS</h1>

	<p class="freedoms">
		Tour
		<span class="variable-info">
			{somme - 4}
		</span>
		•
		<span class="variable-info">
			{64 - somme}
		</span>
		cases libres
	</p>
</div>

<style>

	.container {
		margin-bottom: var(--margin-top-space-element);
		border-bottom: 1px solid rgb(255 255 255 / 25%);
		width: 100%;
	}

	.info {
		color: var(--color-info);
		font-weight: 600;
		font-size: var(--font-size-title-name);
		font-family: var(--font-family-trait);
	}

	.freedoms {
		font-weight: 500;
		font-family: var(--font-family-trait);
		color: rgb(255 255 255 / 80%);
	}

	

</style>
