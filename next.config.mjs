/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/PORTFOLIO",
  trailingSlash: true,
  devIndicators: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
