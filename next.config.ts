import type { NextConfig } from 'next'

const staticExport = process.env.WEBAPT_STATIC_EXPORT === '1'

const config: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  output: staticExport ? 'export' : undefined,
  trailingSlash: staticExport,
  images: { formats: ['image/avif', 'image/webp'], unoptimized: staticExport },
  headers: staticExport ? undefined : async () => {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
}

export default config
