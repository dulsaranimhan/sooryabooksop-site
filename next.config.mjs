/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Product photos are served from the shop's current site until you run `npm run photos`.
    remotePatterns: [{ protocol: "https", hostname: "sooryabookshop.com.lk", pathname: "/**" }],
  },
};

export default nextConfig;
