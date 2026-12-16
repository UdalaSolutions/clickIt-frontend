export const dynamic = 'force-static';

const SITE_URL = 'https://clickitraffle.com';

export default function sitemap() {
	const pages = [
		{ path: '', priority: 1, changeFrequency: 'weekly' },
		{ path: '/lucky-winner', priority: 0.8, changeFrequency: 'weekly' },
		{ path: '/about-us', priority: 0.6, changeFrequency: 'monthly' },
		{ path: '/contact-us', priority: 0.5, changeFrequency: 'yearly' },
		{ path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
		{ path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
	];

	return pages.map(({ path, priority, changeFrequency }) => ({
		url: `${SITE_URL}${path}`,
		lastModified: new Date(),
		changeFrequency,
		priority,
	}));
}
