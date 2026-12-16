import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './component/navbar';
import ConditionalFooter from './component/ConditionalFooter';

const interSans = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
});

const SITE_URL = 'https://clickitraffle.com';
const DEFAULT_TITLE = 'Click It | Win Big with Our Trusted Online Raffle Platform';
const DEFAULT_DESCRIPTION =
	'Turn your airtime into a chance to win cash prizes. Dial *20067# or text a keyword to 20067 to join transparent weekly and monthly draws on Click It.';

export const metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: DEFAULT_TITLE,
		template: '%s | Click It',
	},
	description: DEFAULT_DESCRIPTION,
	applicationName: 'Click It',
	keywords: [
		'Click It',
		'raffle',
		'airtime raffle',
		'win cash Nigeria',
		'20067',
		'weekly draw',
		'monthly draw',
		'MTN',
		'Airtel',
		'Glo',
	],
	alternates: { canonical: '/' },
	openGraph: {
		type: 'website',
		url: SITE_URL,
		siteName: 'Click It',
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		locale: 'en_NG',
	},
	twitter: {
		card: 'summary_large_image',
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
	},
	robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
	return (
		<html lang='en'>
			<body className={`${interSans.className} antialiased`}>
				<Navbar />
				<div className='page-fade'>{children}</div>
				<ConditionalFooter />
			</body>
		</html>
	);
}
