import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/products", destination: "/solutions", permanent: true },
      { source: "/products/nova", destination: "/solutions/voice-ai", permanent: true },
      { source: "/products/email-agent", destination: "/solutions/communications", permanent: true },
      {
        source: "/portfolio/learning-platform",
        destination: "/portfolio/charter-school-website",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
