<script lang="ts">
	import { page } from '$app/state';
	import CustomerDashboard from '#lib/components/CustomerDashboard.svelte';
	import { fetchCustomers } from '#lib/customers/api.js';
	import type { CustomersLoader } from '#lib/customers/customers-resource.svelte.js';

	const simulate = page.url.searchParams.get('simulate');
	const params = new URLSearchParams(simulate ? { simulate } : {});

	const loadCustomers: CustomersLoader = (signal) => fetchCustomers({ signal, params });
</script>

<svelte:head>
	<title>Customer Dashboard</title>
</svelte:head>

<CustomerDashboard loader={loadCustomers} />
