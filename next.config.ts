import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Imposter is a single self-contained page in public/; serve it at /imposter.
  async rewrites() {
    return [{ source: "/imposter", destination: "/imposter.html" }];
  },
};

export default nextConfig;
