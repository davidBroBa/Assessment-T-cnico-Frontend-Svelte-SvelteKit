export const CUSTOMER_STATUSES = ['ACTIVE', 'PENDING', 'BLOCKED'] as const;

export type CustomerStatus = (typeof CUSTOMER_STATUSES)[number];

export interface Customer {
	id: string;
	name: string;
	email: string;
	status: CustomerStatus;
	created_at: string;
}

export type StatusFilter = CustomerStatus | 'ALL';

export const STATUS_LABELS: Record<CustomerStatus, { singular: string; plural: string }> = {
	ACTIVE: { singular: 'Activo', plural: 'Activos' },
	PENDING: { singular: 'Pendiente', plural: 'Pendientes' },
	BLOCKED: { singular: 'Bloqueado', plural: 'Bloqueados' }
};

export function isCustomerStatus(value: unknown): value is CustomerStatus {
	return typeof value === 'string' && (CUSTOMER_STATUSES as readonly string[]).includes(value);
}
