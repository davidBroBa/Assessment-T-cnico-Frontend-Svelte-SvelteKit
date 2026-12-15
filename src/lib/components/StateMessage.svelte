<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		description,
		tone = 'neutral',
		action
	}: {
		title: string;
		description: string;
		tone?: 'neutral' | 'error';
		action?: Snippet;
	} = $props();
</script>

<div class="message" data-tone={tone} role={tone === 'error' ? 'alert' : 'status'}>
	<p class="title">{title}</p>
	<p class="description">{description}</p>
	{#if action}
		<div class="action">{@render action()}</div>
	{/if}
</div>

<style>
	.message {
		display: grid;
		justify-items: center;
		gap: 0.5rem;
		padding: 3rem 1.5rem;
		text-align: center;
	}
	.title {
		margin: 0;
		font-size: 1.0625rem;
		font-weight: 600;
	}
	[data-tone='error'] .title {
		color: var(--color-blocked);
	}
	.description {
		max-width: 32rem;
		margin: 0;
		color: var(--color-muted);
	}
	.action {
		margin-top: 0.75rem;
	}
</style>
