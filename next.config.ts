import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
    rules: {
      '*.mp4': {
        type: 'asset',
      },
    },
  },
  // Enable static export only when explicitly requested (e.g. OUTPUT_EXPORT=true).
  // Otherwise build a standalone Node server (server.js) for Azure App Service, so live stores load on demand.
  ...(process.env.OUTPUT_EXPORT === 'true' ? { output: 'export' } : { output: 'standalone' }),
  images: {
    unoptimized: true,
  },
  // Kitchen-leads version: the old home-page drafts are not part of this version.
  async redirects() {
    return [
      ...['/home', '/homeV2', '/homeV3'].map((source) => ({ source, destination: '/', permanent: false })),
      // Switched off for now — remove a path here to bring its page back.
      // '/kitchens' is the list only; the sample store at /kitchens/kirans-kitchen still opens.
      ...['/faq', '/contact', '/kitchens'].map((source) => ({ source, destination: '/', permanent: false })),
      // 'For home chefs' page is not used in this version — cooks go straight to the application.
      { source: '/partners', destination: '/join?from=partners-redirect', permanent: false },
    ]
  },
}

export default nextConfig
