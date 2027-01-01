/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.VERCEL === "1" ? {} : { output: "export" }),
  images: { unoptimized: true },
  poweredByHeader: false,
  trailingSlash: true,
  // Social crawlers should receive complete metadata in the initial HTML.
  htmlLimitedBots: /.*/
};
export default nextConfig;
