const format = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' });

export const formatDate = (date: Date) => format.format(date);

const formatWithTime = new Intl.DateTimeFormat('fr-FR', {
	dateStyle: 'long',
	timeStyle: 'short',
	timeZone: 'Europe/Paris',
});

export const formatDateTime = (date: Date) => formatWithTime.format(date);
