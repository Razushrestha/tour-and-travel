export async function GET() {
  const currentDate = new Date().toISOString();
  
  const servicesSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  
  <!-- Core Services -->
  <url>
    <loc>https://bromoadventure.com/services/trekking-guides</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/trekking-guides.jpg</image:loc>
      <image:title>Professional Trekking Guides</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/climbing-guides</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/permits-visa</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/equipment-rental</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/transportation</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/helicopter-rescue</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/medical-assistance</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Accommodation Services -->
  <url>
    <loc>https://bromoadventure.com/services/hotel-booking</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/luxury-lodges</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/camping-services</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <!-- Specialized Services -->
  <url>
    <loc>https://bromoadventure.com/services/custom-itinerary</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/group-packages</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/solo-travel</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/family-packages</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/photography-tours</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/spiritual-tours</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <!-- Training Services -->
  <url>
    <loc>https://bromoadventure.com/services/mountaineering-training</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/pre-trek-training</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/wilderness-first-aid</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <!-- Equipment & Gear -->
  <url>
    <loc>https://bromoadventure.com/services/gear-packing-list</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/equipment-purchase</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/gear-testing</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <!-- Logistics -->
  <url>
    <loc>https://bromoadventure.com/services/airport-pickup</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/cargo-logistics</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/expedition-logistics</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Support Services -->
  <url>
    <loc>https://bromoadventure.com/services/24-7-support</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/emergency-contact</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/travel-insurance</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/weather-updates</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <!-- Tour & Travel Agency Services -->
  <url>
    <loc>https://bromoadventure.com/services/tour-and-travel-agency</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/tour-operators</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/tourism-services</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/tour-guide-services</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/tourist-information</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/tour-packages</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/tourism-consulting</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>

  <!-- Consultation Services -->
  <url>
    <loc>https://bromoadventure.com/services/free-consultation</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/trip-planning</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/route-advice</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Corporate Services -->
  <url>
    <loc>https://bromoadventure.com/services/corporate-retreats</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/team-building</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/film-expedition-support</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.45</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/services/research-expedition-support</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.45</priority>
  </url>
  
</urlset>`;

  return new Response(servicesSitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400'
    },
  });
}