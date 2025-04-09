import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  middleware: true,
  matcher: ["/api/:path*", "/api/admin/**"],
};

export default nextConfig;
