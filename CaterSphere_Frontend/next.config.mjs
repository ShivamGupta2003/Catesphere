/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "lh3.googleusercontent.com", // Replace with actual domain
          },
        ],
      },
};

export default nextConfig;
