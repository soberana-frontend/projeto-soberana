/** @type {import('next').NextConfig} */

// On Vercel, fail the build instead of deploying a site whose /api points at localhost
// or whose visitors all share one rate-limit bucket. Changing either value needs a redeploy.
if (process.env.VERCEL) {
  for (const name of ['BACKEND_URL', 'PROXY_SECRET']) {
    if (!process.env[name]) {
      throw new Error(`${name} is not set. Add it in Vercel > Settings > Environment Variables and redeploy.`);
    }
  }
}

// Same default as src/lib/api-base.ts
const backendOrigin = (process.env.BACKEND_URL ?? 'http://localhost:3333').replace(/\/+$/, '');

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  // The browser calls /api on the site itself; the request is passed on to the backend.
  // This keeps the admin session cookie on the site's domain (see docs/superpowers/specs).
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${backendOrigin}/api/:path*` }];
  },

  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
