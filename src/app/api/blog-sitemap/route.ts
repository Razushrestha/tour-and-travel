export async function GET() {
  const currentDate = new Date().toISOString();
  
  const blogSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  
  <!-- Travel Tips -->
  <url>
    <loc>https://bromoadventure.com/blog/everest-base-camp-training</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/everest-training.jpg</image:loc>
      <image:title>Everest Base Camp Training Guide</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/altitude-sickness-prevention</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/trekking-gear-checklist</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/best-time-trek-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/nepal-trekking-permits</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/everest-vs-annapurna</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/solo-trekking-tips</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/female-trekking-guide</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/budget-trekking-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/luxury-trekking-options</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Cultural Insights -->
  <url>
    <loc>https://bromoadventure.com/blog/sherpa-culture-everest</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/sherpa-culture.jpg</image:loc>
      <image:title>Sherpa Culture in Everest Region</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/nepal-festivals-calendar</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/himalayan-wildlife</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/nepal-food-guide</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/buddhism-in-himalayas</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <!-- Adventure Stories -->
  <url>
    <loc>https://bromoadventure.com/blog/everest-summit-story</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/rescue-stories-himalayas</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/first-time-himalaya</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/climbing-success-tips</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <!-- Photography & Videos -->
  <url>
    <loc>https://bromoadventure.com/blog/himalayan-photography-tips</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/drone-photography-himalayas</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <!-- Health & Safety -->
  <url>
    <loc>https://bromoadventure.com/blog/trekking-fitness-plan</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/high-altitude-health</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/emergency-procedures</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/travel-insurance-trekking</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <!-- Tourism & Travel Guides -->
  <url>
    <loc>https://bromoadventure.com/blog/tour-and-travel-guide-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/nepal-travel-guide.jpg</image:loc>
      <image:title>Complete Tour and Travel Guide for Nepal</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tourist-places-kathmandu-guide</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tourist-places-lalitpur-patan</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tourism-in-nepal-overview</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tour-guide-tips-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tourist-family-travel-tips</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/choosing-tour-operator-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tourism-board-nepal-guidelines</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tour-and-travel-agency-selection</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/tourna-op-travel-app</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>

  <!-- Seasonal Content -->
  <url>
    <loc>https://bromoadventure.com/blog/winter-trekking-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/monsoon-trekking-guide</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.55</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/spring-trekking-season</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/blog/autumn-himalaya-views</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
</urlset>`;

  return new Response(blogSitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400'
    },
  });
}