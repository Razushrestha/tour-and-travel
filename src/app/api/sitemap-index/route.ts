export async function GET() {
  const currentDate = new Date().toISOString();
  
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  
  <!-- Main Content Sitemap -->
  <sitemap>
    <loc>https://bromoadventure.com/api/sitemap</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <!-- Specialized Content Sitemaps -->
  <sitemap>
    <loc>https://bromoadventure.com/trekking-sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <sitemap>
    <loc>https://bromoadventure.com/tours-sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <sitemap>
    <loc>https://bromoadventure.com/climbing-sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <sitemap>
    <loc>https://bromoadventure.com/blog-sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <sitemap>
    <loc>https://bromoadventure.com/destinations-sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <sitemap>
    <loc>https://bromoadventure.com/services-sitemap.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <!-- Media Sitemaps -->
  <sitemap>
    <loc>https://bromoadventure.com/sitemap-images.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
  <sitemap>
    <loc>https://bromoadventure.com/sitemap-news.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  
</sitemapindex>`;

  return new Response(sitemapIndex, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400'
    },
  });
}