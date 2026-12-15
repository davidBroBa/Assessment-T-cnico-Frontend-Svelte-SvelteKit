<script lang="ts">
	let { rows = 5 }: { rows?: number } = $props();
</script>

<div class="loading" role="status" aria-live="polite">
	<span class="visually-hidden">Cargando clientes…</span>
	{#each { length: rows }, index (index)}
		<div class="row" aria-hidden="true">
			<span class="bar wide"></span>
			<span class="bar"></span>
			<span class="bar short"></span>
		</div>
	{/each}
</div>

<style>
	.row {
		display: grid;
		grid-template-columns: 2fr 3fr 1fr;
		gap: 1.5rem;
		padding: 1.15rem 1rem;
		border-bottom: 1px solid var(--color-border);
	}
	.row:last-child {
		border-bottom: 0;
	}
	.bar {
		height: 0.75rem;
		border-radius: 999px;
		background: linear-gradient(
			90deg,
			var(--color-surface-2) 25%,
			var(--color-border) 50%,
			var(--color-surface-2) 75%
		);
		background-size: 200% 100%;
		animation: shimmer 1.4s ease-in-out infinite;
	}
	.short {
		width: 5rem;
	}
	@media (max-width: 639px) {
		.row {
			grid-template-columns: 1fr;
			gap: 0.6rem;
		}
		.wide {
			width: 60%;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.bar {
			animation: none;
		}
	}
	@keyframes shimmer {
		from {
			background-position: 200% 0;
		}
		to {
			background-position: -200% 0;
		}
	}
</style>
