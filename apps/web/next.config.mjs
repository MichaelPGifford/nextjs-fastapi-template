/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Proxy /api/* to the FastAPI backend in development so the browser talks to a
  // single origin and there is no CORS to configure locally.
  async rewrites() {
    const apiUrl = process.env.API_URL ?? 'http://localhost:8000';
    return [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }];
  },
};

export default nextConfig;
