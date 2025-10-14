import { NextResponse } from 'next/server';

export async function GET() {
  const currentDate = new Date().toISOString();
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
  
  <!-- Homepage - Highest Priority -->
  <url>
    <loc>https://bromoadventure.com</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/hero-everest-base-camp.jpg</image:loc>
      <image:title>Everest Base Camp Trek - Nepal's Ultimate Adventure</image:title>
      <image:caption>Experience the legendary Everest Base Camp trek with expert guides</image:caption>
    </image:image>
  </url>

  <!-- Main Category Pages -->
  <url>
    <loc>https://bromoadventure.com/trekking</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/nepal-trekking-overview.jpg</image:loc>
      <image:title>Nepal Trekking Packages</image:title>
      <image:caption>Comprehensive trekking packages for all skill levels in Nepal</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/tour</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/nepal-cultural-tours.jpg</image:loc>
      <image:title>Nepal Cultural Tours</image:title>
      <image:caption>Explore Nepal's rich cultural heritage and ancient traditions</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/climbing</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/peak-climbing-nepal.jpg</image:loc>
      <image:title>Peak Climbing in Nepal</image:title>
      <image:caption>Technical and non-technical peak climbing adventures</image:caption>
    </image:image>
  </url>

  <!-- Company & Contact Pages -->
  <url>
    <loc>https://bromoadventure.com/company</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/contact</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Popular Trekking Routes -->
  <url>
    <loc>https://bromoadventure.com/trekking/everest-base-camp</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/everest-base-camp-trek.jpg</image:loc>
      <image:title>Everest Base Camp Trek 14 Days</image:title>
      <image:caption>The ultimate adventure to Everest Base Camp in 14 days</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/annapurna-circuit</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/annapurna-circuit-trek.jpg</image:loc>
      <image:title>Annapurna Circuit Trek 16 Days</image:title>
      <image:caption>Classic circuit trek around the Annapurna massif</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/annapurna-base-camp</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/annapurna-base-camp.jpg</image:loc>
      <image:title>Annapurna Base Camp Trek 12 Days</image:title>
      <image:caption>Trek to the heart of the Annapurna sanctuary</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/langtang-valley</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/langtang-valley-trek.jpg</image:loc>
      <image:title>Langtang Valley Trek 10 Days</image:title>
      <image:caption>Beautiful valley trek close to Kathmandu</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/manaslu-circuit</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/manaslu-circuit-trek.jpg</image:loc>
      <image:title>Manaslu Circuit Trek 18 Days</image:title>
      <image:caption>Remote circuit trek around the eighth highest mountain</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/gokyo-lakes</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/gokyo-lakes-trek.jpg</image:loc>
      <image:title>Gokyo Lakes Trek 15 Days</image:title>
      <image:caption>Pristine high-altitude lakes in the Everest region</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/upper-mustang</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/upper-mustang-trek.jpg</image:loc>
      <image:title>Upper Mustang Trek 14 Days</image:title>
      <image:caption>Ancient forbidden kingdom with Tibetan culture</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/three-passes</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/three-passes-trek.jpg</image:loc>
      <image:title>Three Passes Trek 20 Days</image:title>
      <image:caption>Ultimate Everest region adventure crossing three high passes</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/trekking/everest-gokyo</loc>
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

  <!-- Tours -->
  <url>
    <loc>https://bromoadventure.com/tours/kathmandu-valley</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/kathmandu-valley-tour.jpg</image:loc>
      <image:title>Kathmandu Valley Cultural Tour</image:title>
      <image:caption>Explore UNESCO World Heritage sites in Kathmandu Valley</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/tours/chitwan-safari</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/chitwan-safari.jpg</image:loc>
      <image:title>Chitwan National Park Safari</image:title>
      <image:caption>Wildlife safari in Nepal's premier national park</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/tours/pokhara-city</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/tours/lumbini-pilgrimage</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/tours/nepal-tibet</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.65</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/tours/bhutan-extension</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Peak Climbing -->
  <url>
    <loc>https://bromoadventure.com/climbing/island-peak</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/island-peak-climbing.jpg</image:loc>
      <image:title>Island Peak Climbing 18 Days</image:title>
      <image:caption>Technical peak climbing in the Everest region</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/climbing/mera-peak</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/mera-peak-climbing.jpg</image:loc>
      <image:title>Mera Peak Climbing 19 Days</image:title>
      <image:caption>Nepal's highest trekking peak at 6,476m</image:caption>
    </image:image>
  </url>

  <url>
    <loc>https://bromoadventure.com/climbing/lobuche-peak</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/climbing/pisang-peak</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/climbing/ama-dablam</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Expeditions -->
  <url>
    <loc>https://bromoadventure.com/climbing/everest-expedition</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/climbing/manaslu-expedition</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Information Pages -->
  <url>
    <loc>https://bromoadventure.com/travel-information</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/nepal-guide</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <!-- Tourism & Tour Services Pages -->
  <url>
    <loc>https://bromoadventure.com/tourist-places-kathmandu</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/kathmandu-durbar-square.jpg</image:loc>
      <image:title>Top Tourist Places in Kathmandu</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tourist-places-lalitpur</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>https://bromoadventure.com/images/patan-durbar-square.jpg</image:loc>
      <image:title>Tourist Places in Lalitpur Patan</image:title>
    </image:image>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tourism-in-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tour-and-travel-agency-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tour-guide-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tourist-family-packages</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tourism-board-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tour-operators-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tourist-bus-kathmandu-pokhara</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tourism-investment-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tour-and-travel-website</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tourna-op</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>https://bromoadventure.com/tournament-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/visa-information</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/packing-list</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/altitude-sickness</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/travel-insurance</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Blog/News Pages -->
  <url>
    <loc>https://bromoadventure.com/blog</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/blog/everest-base-camp-guide</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/blog/best-time-trek-nepal</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/blog/fitness-preparation-trekking</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Legal Pages -->
  <url>
    <loc>https://bromoadventure.com/terms-conditions</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/privacy-policy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/cancellation-policy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.4</priority>
  </url>

  <!-- Regional Pages -->
  <url>
    <loc>https://bromoadventure.com/region/everest</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/region/annapurna</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/region/langtang</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/region/mustang</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/region/manaslu</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Service Pages -->
  <url>
    <loc>https://bromoadventure.com/services</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/equipment-rental</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/porter-guide-service</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/helicopter-rescue</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <!-- Testimonials & Reviews -->
  <url>
    <loc>https://bromoadventure.com/testimonials</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/reviews</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Gallery -->
  <url>
    <loc>https://bromoadventure.com/gallery</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/gallery/everest-photos</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/gallery/annapurna-photos</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <!-- FAQ -->
  <url>
    <loc>https://bromoadventure.com/faq</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/faq/trekking</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

  <url>
    <loc>https://bromoadventure.com/faq/climbing</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>

</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}