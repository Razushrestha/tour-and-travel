/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance optimizations
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', '@heroicons/react'],
  },

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    dangerouslyAllowSVG: false,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    minimumCacheTTL: 60,
  },

  // Compression
  compress: true,
  
  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
        ]
      },
    ];
  },

  // Rewrites for better SEO
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap'
      },
      {
        source: '/sitemap-images.xml',
        destination: '/api/images-sitemap'
      },
      {
        source: '/sitemap-news.xml',
        destination: '/api/news-sitemap'
      },
      {
        source: '/trekking-sitemap.xml',
        destination: '/api/trekking-sitemap'
      },
      {
        source: '/tours-sitemap.xml',
        destination: '/api/tours-sitemap'
      },
      {
        source: '/climbing-sitemap.xml',
        destination: '/api/climbing-sitemap'
      },
      {
        source: '/blog-sitemap.xml',
        destination: '/api/blog-sitemap'
      },
      {
        source: '/destinations-sitemap.xml',
        destination: '/api/destinations-sitemap'
      },
      {
        source: '/services-sitemap.xml',
        destination: '/api/services-sitemap'
      },
      {
        source: '/robots.txt',
        destination: '/api/robots'
      },
      {
        source: '/sitemap-index.xml',
        destination: '/api/sitemap-index'
      },
      {
        source: '/blog-sitemap.xml',
        destination: '/api/blog-sitemap'
      },
      {
        source: '/destinations-sitemap.xml',
        destination: '/api/destinations-sitemap'
      },
      {
        source: '/services-sitemap.xml',
        destination: '/api/services-sitemap'
      }
    ];
  }
};

export default nextConfig;