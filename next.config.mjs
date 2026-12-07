/** @type {import('next').NextConfig} */
const nextConfig = {
	// Every page is static, so build plain HTML/CSS/JS into ./out for Cloudflare to serve.
	output: 'export',
	// The image optimizer needs a server; our images are SVGs (never optimized anyway).
	images: { unoptimized: true },
};

export default nextConfig;
