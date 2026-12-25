/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: "" },
  experimental: {
    optimizePackageImports: ["@react-three/fiber", "three"],
  },
}

export default nextConfig
