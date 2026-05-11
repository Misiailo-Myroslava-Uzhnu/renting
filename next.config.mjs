/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            // Prevent MIME-type sniffing
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            // Prevent clickjacking — disallow embedding in iframes
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            // Disable legacy XSS filter (modern approach is CSP)
            key: 'X-XSS-Protection',
            value: '0',
          },
          {
            // Control what's sent in Referrer header on navigation
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            // Restrict access to camera, mic, geolocation
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

export default nextConfig