<script lang="ts">
	import { STATUS_LABELS, type CustomerStatus } from '#lib/customers/types.js';

	let { status }: { status: CustomerStatus } = $props();
</script>

<span class="badge" data-status={status}>
	<span class="dot" aria-hidden="true"></span>
	{STATUS_LABELS[status].singular}
</span>

<style>
	.badge {
		--tone: var(--color-muted);
		--tone-bg: var(--color-surface-2);
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
		background: var(--tone-bg);
		color: var(--tone);
		font-size: 0.8125rem;
		font-weight: 600;
		line-height: 1.4;
		white-space: nowrap;
	}
	.dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: currentColor;
	}
	[data-status='ACTIVE'] {
		--tone: var(--color-active);
		--tone-bg: var(--color-active-bg);
	}
	[data-status='PENDING'] {
		--tone: var(--color-pending);
		--tone-bg: var(--color-pending-bg);
	}
	[data-status='BLOCKED'] {
		--tone: var(--color-blocked);
		--tone-bg: var(--color-blocked-bg);
	}
</style>
