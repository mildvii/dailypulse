import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  // Every route is statically generated at build time (see generateStaticParams),
  // so the app can be deployed to Vercel Pro with zero server configuration.
  images: { unoptimized: true },
};

export default nextConfig;
