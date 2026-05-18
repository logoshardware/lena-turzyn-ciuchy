/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        // Optional: be more specific for security
        // pathname: '/photo-**',
      },
    ],
  },
};

export default nextConfig;