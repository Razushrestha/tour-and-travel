import { NextResponse } from 'next/server';

export async function GET() {
  const currentDate = new Date().toISOString();
  
  const trekkingSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  
  <!-- Everest Region Treks -->
  <url>
    <loc>https://bromoadventure.com/trekking/everest-base-camp</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/everest-base-camp-trek.jpg</image:loc>
      <image:title>Everest Base Camp Trek 14 Days</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/everest-base-camp-luxury</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/everest-base-camp-helicopter</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/gokyo-lakes</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/gokyo-lakes.jpg</image:loc>
      <image:title>Gokyo Lakes Trek</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/everest-gokyo-combo</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/three-passes</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/everest-cho-la-pass</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/kala-patthar</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <!-- Annapurna Region Treks -->
  <url>
    <loc>https://bromoadventure.com/trekking/annapurna-circuit</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/annapurna-circuit.jpg</image:loc>
      <image:title>Annapurna Circuit Trek</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/annapurna-base-camp</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/annapurna-sanctuary</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/poon-hill</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/mardi-himal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/khopra-ridge</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <!-- Langtang Region Treks -->
  <url>
    <loc>https://bromoadventure.com/trekking/langtang-valley</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/langtang-valley.jpg</image:loc>
      <image:title>Langtang Valley Trek</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/langtang-gosaikunda</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/helambu</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/tamang-heritage</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <!-- Manaslu Region Treks -->
  <url>
    <loc>https://bromoadventure.com/trekking/manaslu-circuit</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/manaslu-circuit.jpg</image:loc>
      <image:title>Manaslu Circuit Trek</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/tsum-valley</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/manaslu-tsum-valley</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <!-- Other Popular Treks -->
  <url>
    <loc>https://bromoadventure.com/trekking/upper-mustang</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/upper-mustang.jpg</image:loc>
      <image:title>Upper Mustang Trek</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/upper-dolpo</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/kanchenjunga</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/makalu-base-camp</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/dhaulagiri-circuit</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Short Treks -->
  <url>
    <loc>https://bromoadventure.com/trekking/nagarkot-changunarayan</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/shivapuri-day-hike</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/trekking/kathmandu-valley-rim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.45</priority>
  </url>
  
</urlset>`;

  return new NextResponse(trekkingSitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}