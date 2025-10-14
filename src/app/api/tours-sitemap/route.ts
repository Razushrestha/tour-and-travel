import { NextResponse } from 'next/server';

export async function GET() {
  const currentDate = new Date().toISOString();
  
  const toursSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  
  <!-- Cultural Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/kathmandu-valley</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/kathmandu-valley.jpg</image:loc>
      <image:title>Kathmandu Valley Cultural Tour</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/kathmandu-bhaktapur-patan</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/heritage-sites-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/cultural-immersion</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <!-- Wildlife Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/chitwan-safari</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/chitwan-safari.jpg</image:loc>
      <image:title>Chitwan Safari Tour</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/bardia-national-park</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/chitwan-bardia-combo</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/koshi-tappu-wildlife</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- City Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/pokhara-city</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/pokhara-city.jpg</image:loc>
      <image:title>Pokhara City Tour</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/pokhara-sarangkot</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/bandipur-gorkha</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Spiritual Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/lumbini-pilgrimage</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/lumbini-pilgrimage.jpg</image:loc>
      <image:title>Lumbini Pilgrimage Tour</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/muktinath-pilgrimage</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/spiritual-journey</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/buddhist-circuit</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Combination Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/nepal-tibet</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/nepal-tibet.jpg</image:loc>
      <image:title>Nepal Tibet Tour</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/bhutan-extension</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/nepal-india-tibet</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/golden-triangle-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <!-- Adventure Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/everest-helicopter</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/annapurna-helicopter</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/mountain-flight</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/paragliding-pokhara</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/white-water-rafting</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Luxury Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/luxury-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/premium-heritage</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <!-- Photography Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/photography-workshop</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tours/himalayan-photography</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
</urlset>`;

  return new NextResponse(toursSitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}