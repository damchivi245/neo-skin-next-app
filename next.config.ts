import { NextResponse } from "next/server";
import withBundleAnalyzer from "@next/bundle-analyzer";

export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/admin/:path*"],
};

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default bundleAnalyzer({
  // Các cấu hình khác của Next.js
  reactStrictMode: true, // hoặc các cấu hình khác tùy theo dự án
});
