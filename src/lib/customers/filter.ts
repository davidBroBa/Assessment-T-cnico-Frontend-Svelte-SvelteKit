import { CUSTOMER_STATUSES, type Customer, type StatusFilter } from './types.js';

export interface CustomerFilters {
	status: StatusFilter;
	query: string;
}

function normalize(text: string): string {
	return text
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.trim();
}

export function filterCustomers(
	customers: readonly Customer[],
	filters: CustomerFilters
): Customer[] {
	const needle = normalize(filters.query);
	return customers.filter((customer) => {
		if (filters.status !== 'ALL' && customer.status !== filters.status) return false;
		if (needle === '') return true;
		return normalize(customer.name).includes(needle) || normalize(customer.email).includes(needle);
	});
}

export function countByStatus(customers: readonly Customer[]): Record<StatusFilter, number> {
	const counts = { ALL: customers.length } as Record<StatusFilter, number>;
	for (const status of CUSTOMER_STATUSES) counts[status] = 0;
	for (const customer of customers) counts[customer.status] += 1;
	return counts;
}
