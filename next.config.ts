import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder cover art ships as SVG; allow next/image to serve it.
    // Swap these for raster photos and this can be removed.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
