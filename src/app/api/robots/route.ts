import { NextResponse } from 'next/server';

export async function GET() {
  const robots = `# Robots.txt for Bromo Adventure Travel
# Nepal's Premier Trekking, Tours & Climbing Adventures
# Website: https://bromoadventure.com
# Last Updated: ${new Date().toISOString().split('T')[0]}

# Main search engine crawlers
User-agent: Googlebot
Allow: /
Crawl-delay: 1

User-agent: Bingbot
Allow: /
Crawl-delay: 1

User-agent: Slurp
Allow: /
Crawl-delay: 1

User-agent: DuckDuckBot
Allow: /
Crawl-delay: 1

User-agent: Baiduspider
Allow: /
Crawl-delay: 2

User-agent: YandexBot
Allow: /
Crawl-delay: 1

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: WhatsApp
Allow: /

# Default rule for all other crawlers
User-agent: *
Allow: /
Crawl-delay: 1

# Explicitly allow important pages
Allow: /trekking
Allow: /tour
Allow: /climbing
Allow: /contact
Allow: /company
Allow: /sitemap.xml
Allow: /robots.txt

# Disallow admin and sensitive areas
Disallow: /api/
Disallow: /_next/
Disallow: /admin/
Disallow: /dashboard/
Disallow: /login/
Disallow: /signup/
Disallow: /private/
Disallow: /temp/
Disallow: /backup/
Disallow: /.git/
Disallow: /node_modules/
Disallow: /.env*
Disallow: /package*.json
Disallow: /yarn.lock
Disallow: /tsconfig.json
Disallow: /next.config.*
Disallow: /tailwind.config.*
Disallow: /postcss.config.*
Disallow: /*.log
Disallow: /error/
Disallow: /404/
Disallow: /500/

# Disallow URL parameters that might cause duplicate content
Disallow: /*?*utm_
Disallow: /*?*session_id=
Disallow: /*?*PHPSESSID=
Disallow: /*?*sid=
Disallow: /*?*sort=
Disallow: /*?*filter=
Disallow: /*?*page=*&*
Disallow: /*&page=
Disallow: /*?*ref=
Disallow: /*?*source=
Disallow: /*?*campaign=

# Block specific file types
Disallow: /*.pdf$
Disallow: /*.doc$
Disallow: /*.docx$
Disallow: /*.xls$
Disallow: /*.xlsx$
Disallow: /*.ppt$
Disallow: /*.pptx$

# Block bad bots and scrapers
User-agent: 008
Disallow: /

User-agent: 360Spider
Disallow: /

User-agent: AhrefsBot
Disallow: /

User-agent: SemrushBot
Disallow: /

User-agent: MJ12bot
Disallow: /

User-agent: DotBot
Disallow: /

User-agent: BLEXBot
Disallow: /

User-agent: SeznamBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: ChatGPT-User
Disallow: /

User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: anthropic-ai
Disallow: /

User-agent: Claude-Web
Disallow: /

# Sitemaps - Tour and Travel Agency Nepal
Sitemap: https://bromoadventure.com/sitemap.xml
Sitemap: https://bromoadventure.com/sitemap-index.xml
Sitemap: https://bromoadventure.com/sitemap-images.xml
Sitemap: https://bromoadventure.com/sitemap-news.xml

# Tourism content sitemaps
Sitemap: https://bromoadventure.com/trekking-sitemap.xml
Sitemap: https://bromoadventure.com/tours-sitemap.xml
Sitemap: https://bromoadventure.com/climbing-sitemap.xml
Sitemap: https://bromoadventure.com/blog-sitemap.xml
Sitemap: https://bromoadventure.com/destinations-sitemap.xml
Sitemap: https://bromoadventure.com/services-sitemap.xml

# Host directive (specify preferred domain)
Host: https://bromoadventure.com

# Request rate (requests per second)
Request-rate: 1/1s

# Visit time (preferred crawl time in GMT)
Visit-time: 0200-0600

# Clean-param (ignore URL parameters)
Clean-param: utm_source
Clean-param: utm_medium
Clean-param: utm_campaign
Clean-param: utm_content
Clean-param: utm_term
Clean-param: gclid
Clean-param: fbclid
Clean-param: _ga
Clean-param: _gid
Clean-param: source
Clean-param: ref
Clean-param: session_id`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}