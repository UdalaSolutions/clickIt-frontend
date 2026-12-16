// Game flow pages: keep them out of search results.
export const metadata = {
	title: 'Play now',
	robots: { index: false, follow: true },
	alternates: { canonical: null },
};

export default function PlayNowLayout({ children }) {
	return children;
}
