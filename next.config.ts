import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => {
  const distDir = phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next";
  if (process.env.GITHUB_PAGES === "true") {
    return {
      distDir,
      output: "export",
      basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
      images: { unoptimized: true },
      trailingSlash: true,
    };
  }

  return {
    distDir,
    async headers() {
      return [{ source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ] }];
    },
  };
};

export default nextConfig;
