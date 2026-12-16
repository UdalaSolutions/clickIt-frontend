export const dynamic = 'force-static';

export default function robots() {
	return {
		rules: { userAgent: '*', allow: '/', disallow: '/play-now' },
		sitemap: 'https://clickitraffle.com/sitemap.xml',
		host: 'https://clickitraffle.com',
	};
}
