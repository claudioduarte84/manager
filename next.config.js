/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,

  // Aumenta o limite do body das API routes (para JSON com muitos dados)
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
}

module.exports = nextConfig
