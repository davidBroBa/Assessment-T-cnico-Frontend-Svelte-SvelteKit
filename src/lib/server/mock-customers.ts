import type { Customer } from '#lib/customers/types.js';

export const MOCK_CUSTOMERS: readonly Customer[] = [
	{
		id: '6f1c2a10-0001-4c1e-9a01-000000000001',
		name: 'Juan Pérez',
		email: 'juan.perez@example.com',
		status: 'ACTIVE',
		created_at: '2026-01-08T14:22:00Z'
	},
	{
		id: '6f1c2a10-0002-4c1e-9a01-000000000002',
		name: 'María Fernández',
		email: 'maria.fernandez@example.com',
		status: 'PENDING',
		created_at: '2026-01-15T09:05:00Z'
	},
	{
		id: '6f1c2a10-0003-4c1e-9a01-000000000003',
		name: 'Carlos Ramírez',
		email: 'carlos.ramirez@finanzas.mx',
		status: 'BLOCKED',
		created_at: '2026-02-02T18:40:00Z'
	},
	{
		id: '6f1c2a10-0004-4c1e-9a01-000000000004',
		name: 'Lucía Torres',
		email: 'lucia.torres@example.com',
		status: 'ACTIVE',
		created_at: '2026-02-20T11:12:00Z'
	},
	{
		id: '6f1c2a10-0005-4c1e-9a01-000000000005',
		name: 'Andrés Gómez',
		email: 'andres.gomez@correo.com',
		status: 'PENDING',
		created_at: '2026-03-03T16:30:00Z'
	},
	{
		id: '6f1c2a10-0006-4c1e-9a01-000000000006',
		name: 'Sofía Morales',
		email: 'sofia.morales@example.com',
		status: 'ACTIVE',
		created_at: '2026-03-18T08:45:00Z'
	},
	{
		id: '6f1c2a10-0007-4c1e-9a01-000000000007',
		name: 'Diego Hernández',
		email: 'diego.hernandez@empresa.io',
		status: 'ACTIVE',
		created_at: '2026-04-01T13:00:00Z'
	},
	{
		id: '6f1c2a10-0008-4c1e-9a01-000000000008',
		name: 'Valentina Ruiz',
		email: 'valentina.ruiz@example.com',
		status: 'BLOCKED',
		created_at: '2026-04-22T20:15:00Z'
	},
	{
		id: '6f1c2a10-0009-4c1e-9a01-000000000009',
		name: 'Jorge Castillo',
		email: 'jorge.castillo@correo.com',
		status: 'PENDING',
		created_at: '2026-05-09T10:50:00Z'
	},
	{
		id: '6f1c2a10-0010-4c1e-9a01-000000000010',
		name: 'Camila Navarro',
		email: 'camila.navarro@finanzas.mx',
		status: 'ACTIVE',
		created_at: '2026-06-14T15:35:00Z'
	},
	{
		id: '6f1c2a10-0011-4c1e-9a01-000000000011',
		name: 'Ricardo Vargas',
		email: 'ricardo.vargas@example.com',
		status: 'PENDING',
		created_at: '2026-07-27T07:20:00Z'
	},
	{
		id: '6f1c2a10-0012-4c1e-9a01-000000000012',
		name: 'Isabel Ortega',
		email: 'isabel.ortega@empresa.io',
		status: 'ACTIVE',
		created_at: '2026-09-05T12:05:00Z'
	}
];
