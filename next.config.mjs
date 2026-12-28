/** @type {import('next').NextConfig} */
const nextConfig = {
  // The blog was retired in Dec 2026. Send old links (shared posts, search results) to the homepage.
  async redirects() {
    return [
      { source: '/blogs', destination: '/', permanent: true },
      { source: '/blogs/:path*', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
