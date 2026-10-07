import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  images: {
    qualities: [75, 85, 90],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "mjeryuifpstpylnkuigb.supabase.co",
        pathname: "/storage/v1/object/public/product-images/**",
      },
    ],
  },
};

export default nextConfig;