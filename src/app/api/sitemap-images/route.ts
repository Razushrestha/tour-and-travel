import { NextResponse } from 'next/server';

export async function GET() {
  const imagesSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://bromoadventure.com</loc>
    <image:image>
      <image:loc>https://bromoadventure.com/images/hero-everest.jpg</image:loc>
      <image:title>Everest Base Camp Trekking</image:title>
      <image:caption>Experience the ultimate adventure with our Everest Base Camp trekking expedition</image:caption>
    </image:image>
    <image:image>
      <image:loc>https://bromoadventure.com/images/annapurna-circuit.jpg</image:loc>
      <image:title>Annapurna Circuit Trek</image:title>
      <image:caption>Discover the stunning Annapurna mountain range on this classic circuit trek</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://bromoadventure.com/trekking</loc>
    <image:image>
      <image:loc>https://bromoadventure.com/images/trekking-packages.jpg</image:loc>
      <image:title>Nepal Trekking Packages</image:title>
      <image:caption>Comprehensive trekking packages for all skill levels in Nepal</image:caption>
    </image:image>
    <image:image>
      <image:loc>https://bromoadventure.com/images/himalayan-peaks.jpg</image:loc>
      <image:title>Himalayan Mountain Peaks</image:title>
      <image:caption>Breathtaking views of the Himalayan mountain range</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://bromoadventure.com/tour</loc>
    <image:image>
      <image:loc>https://bromoadventure.com/images/cultural-tours.jpg</image:loc>
      <image:title>Nepal Cultural Tours</image:title>
      <image:caption>Explore Nepal's rich cultural heritage and ancient traditions</image:caption>
    </image:image>
    <image:image>
      <image:loc>https://bromoadventure.com/images/wildlife-safari.jpg</image:loc>
      <image:title>Wildlife Safari in Nepal</image:title>
      <image:caption>Encounter exotic wildlife in Nepal's national parks</image:caption>
    </image:image>
  </url>
  <url>
    <loc>https://bromoadventure.com/climbing</loc>
    <image:image>
      <image:loc>https://bromoadventure.com/images/peak-climbing.jpg</image:loc>
      <image:title>Peak Climbing Adventures</image:title>
      <image:caption>Challenge yourself with technical and non-technical peak climbing</image:caption>
    </image:image>
    <image:image>
      <image:loc>https://bromoadventure.com/images/mountain-expedition.jpg</image:loc>
      <image:title>Mountain Climbing Expeditions</image:title>
      <image:caption>Professional guided mountain climbing expeditions in Nepal</image:caption>
    </image:image>
  </url>
</urlset>`;

  return new NextResponse(imagesSitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}