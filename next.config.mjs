/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Disable ESLint during builds
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Disable TypeScript errors during builds
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return [
      {
        source: "/",
        destination: "/",
        has: [
          {
            type: "host",
            value: "artifexlabs.ai",
          },
        ]
      },
    ];
  },
};

export default nextConfig;
