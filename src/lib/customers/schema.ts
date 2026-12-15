import { isCustomerStatus, type Customer } from './types.js';

export class InvalidCustomerPayloadError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'InvalidCustomerPayloadError';
	}
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requireString(item: Record<string, unknown>, field: string, index: number): string {
	const value = item[field];
	if (typeof value !== 'string' || value.length === 0) {
		throw new InvalidCustomerPayloadError(
			`customers[${index}].${field} must be a non-empty string`
		);
	}
	return value;
}

function parseCustomer(value: unknown, index: number): Customer {
	if (!isRecord(value)) {
		throw new InvalidCustomerPayloadError(`customers[${index}] must be an object`);
	}
	const status = value.status;
	if (!isCustomerStatus(status)) {
		throw new InvalidCustomerPayloadError(`customers[${index}].status is not a valid status`);
	}
	const createdAt = requireString(value, 'created_at', index);
	if (Number.isNaN(Date.parse(createdAt))) {
		throw new InvalidCustomerPayloadError(`customers[${index}].created_at is not a valid date`);
	}
	return {
		id: requireString(value, 'id', index),
		name: requireString(value, 'name', index),
		email: requireString(value, 'email', index),
		status,
		created_at: createdAt
	};
}

export function parseCustomers(payload: unknown): Customer[] {
	if (!Array.isArray(payload)) {
		throw new InvalidCustomerPayloadError('customers payload must be an array');
	}
	return payload.map((item: unknown, index) => parseCustomer(item, index));
}
