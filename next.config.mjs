/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export so GitHub Pages can host the site. Keep this on.
  output: 'export',
  // GitHub Pages serves folders, so /publications/ -> /publications/index.html
  trailingSlash: true,
  // The Next.js image optimizer needs a server; GitHub Pages has none.
  images: { unoptimized: true },
};

export default nextConfig;
