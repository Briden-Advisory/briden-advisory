import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tkdgkirxdpdtfwlnmbin.supabase.co",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    // Tech Carry re-slot (Dec 2026): these articles moved from Bags/Travel.
    const techCarryMoves: [string, string][] = [
      ["/blog/bags/best-tech-pouches-2026", "/blog/tech-carry/best-tech-pouches-2026"],
      ["/blog/bags/best-tech-sling-bags-2026", "/blog/tech-carry/best-tech-sling-bags-2026"],
      ["/blog/bags/peak-design-tech-pouch-review", "/blog/tech-carry/peak-design-tech-pouch-review"],
      ["/blog/bags/aer-slim-pouch-review", "/blog/tech-carry/aer-slim-pouch-review"],
      ["/blog/bags/aer-city-sling-2-review", "/blog/tech-carry/aer-city-sling-2-review"],
      ["/blog/travel/best-tech-travel-kits-2026", "/blog/tech-carry/best-tech-travel-kits-2026"],
      ["/blog/travel/best-travel-adapters-2026", "/blog/tech-carry/best-travel-adapters-2026"],
      ["/blog/travel/how-to-organize-tech-for-travel", "/blog/tech-carry/how-to-organize-tech-for-travel"],
    ];
    return techCarryMoves.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
