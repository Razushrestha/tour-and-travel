import { NextResponse } from 'next/server';

export async function GET() {
  const newsSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
  <url>
    <loc>https://bromoadventure.com/news/everest-season-2025</loc>
    <news:news>
      <news:publication>
        <news:name>Bromo Adventure Travel</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${new Date().toISOString()}</news:publication_date>
      <news:title>Everest Climbing Season 2025: Complete Guide and Updates</news:title>
    </news:news>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://bromoadventure.com/news/nepal-trekking-permits</loc>
    <news:news>
      <news:publication>
        <news:name>Bromo Adventure Travel</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${new Date().toISOString()}</news:publication_date>
      <news:title>New Trekking Permit Regulations in Nepal 2025</news:title>
    </news:news>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://bromoadventure.com/news/safety-guidelines</loc>
    <news:news>
      <news:publication>
        <news:name>Bromo Adventure Travel</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${new Date().toISOString()}</news:publication_date>
      <news:title>Updated Safety Guidelines for Himalayan Trekking</news:title>
    </news:news>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`;

  return new NextResponse(newsSitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}