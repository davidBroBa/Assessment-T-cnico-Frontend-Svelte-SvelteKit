import { buildCustomersResponse } from '#lib/server/customers-endpoint.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => buildCustomersResponse(url);
