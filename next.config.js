/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Para carregar GIFs do Supabase Storage
      { protocol: 'https', hostname: '**' },
    ],
  },
};

module.exports = nextConfig;
