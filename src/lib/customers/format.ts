const dateFormatter = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' });
const dateTimeFormatter = new Intl.DateTimeFormat('es-MX', {
	dateStyle: 'long',
	timeStyle: 'short'
});

export function formatDate(iso: string): string {
	return dateFormatter.format(new Date(iso));
}

export function formatDateTime(iso: string): string {
	return dateTimeFormatter.format(new Date(iso));
}
