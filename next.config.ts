import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats; Next will resize & cache automatically.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    minimumCacheTTL: 2678400, // 31 days
  },
  async redirects() {
    // The old per-product detail pages (/products/m-sand etc.) were retired;
    // send any saved or indexed links to the products page.
    return [{ source: "/products/:slug", destination: "/products", permanent: true }];
  },
};

export default nextConfig;
