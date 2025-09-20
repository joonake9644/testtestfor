/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['apis.data.go.kr'],
  },
}

module.exports = nextConfig
