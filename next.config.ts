import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 /* config options here */
 images: {
  remotePatterns: [
   {
    protocol: "https",
    hostname: "res.cloudinary.com",
    pathname: "/mahatta427/image/upload/**",
   },
  ],
 },
 experimental: {
  agentFeedback: true,
 },
 cacheComponents: true,
 partialPrefetching: true,
 turbopack: {
  rules: {
   "globals.css": {
    loaders: ["@tailwindcss/turbopack"],
    as: "*.css",
   },
  },
 },
};

export default nextConfig;
