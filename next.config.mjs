/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Use basePath only if BASE_PATH environment variable is set
  // For GitHub Pages: set BASE_PATH=/webrebuild
  // For Vercel: leave BASE_PATH unset (or set to empty string)
  // For local dev: leave BASE_PATH unset
  ...(process.env.BASE_PATH && {
    basePath: process.env.BASE_PATH,
    assetPrefix: `${process.env.BASE_PATH}/`,
  }),
  //  output: 'export',
}

export default nextConfig
