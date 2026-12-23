/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  // The Portfolio uses its custom domain at the root. configure-pages can
  // supply a base path for alternate GitHub Pages previews.
  ...(process.env.PAGES_BASE_PATH ? { basePath: process.env.PAGES_BASE_PATH } : {}),
}
export default nextConfig
