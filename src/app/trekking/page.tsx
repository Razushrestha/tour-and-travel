'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function TrekkingPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Trekking Categories Data
  const trekkingCategories = {
    'EVEREST REGION': [
      'Everest Base Camp 14 Days',
      '12 Days Everest Base Camp Trek',
      '10 Days Everest Base Camp Trek', 
      'Everest Base Camp Helicopter Trek 11 Days',
      'Luxury Everest Base Camp Heli Trek-11 Days',
      'VVIP Everest Base Camp Trek 9 Days',
      'Everest Three High Passes Trek',
      'Everest Three High Passes Trek – 20 Days',
      'Everest Base Camp Trek Via Gokyo 17 Days',
      'Classical Everest Base Camp Trek 21 Days',
      'Jiri to Everest Base Camp Trek 21 Days',
      'Everest Comfort Trek in Nepal',
      'EBC Trek with Chola and Renjo La Pass',
      'Everest Gokyo Lake Trek 13 Days',
      'Short Gokyo Ri Trek 11 Days',
      'Gokyo and Renjo La Pass Trek – 14 Days',
      'Short Everest View Trek 7 Days',
      'Short Everest Panoramic View Trek 5 Days',
      'Pikey Peak Trek 6 Days',
      'Short Pikey Peak Trek 5 Days'
    ],
    'ANNAPURNA REGION': [
      'Annapurna Circuit Trek',
      '14 Days Annapurna Circuit Trek with flight from Jomsom',
      'Annapurna Circuit with Tilicho Lake Trek 16 Days',
      'Annapurna Circuit with Tilicho Lake Trek',
      'Annapurna Circuit Trek Fly out from Jomsom – 12 Days',
      'Short Annapurna Circuit Trek 10 Days',
      'Annapurna Circuit Trek 9 Days',
      'Annapurna Circuit Trek 7 Days',
      'Annapurna Base Camp Trek via Poon Hill 14 Days',
      'Annapurna Base Camp Trek 11 Days',
      'Annapurna Base Camp Trek – 13 Days',
      'Short Annapurna Base Camp Trek 10 Days',
      'Annapurna Base Camp Trek 7 Days',
      'Annapurna Base Camp Short Trek 5 Days',
      'Nar Phu Valley Trek',
      'Mohare Danda with Poon Hill Trek 7 Days',
      'Khopra Danda Trek (Ridge) and Mohare'
    ],
    'MANASLU REGION': [
      'Manaslu Circuit Trek 14 Days',
      '12 Days Manaslu Circuit Trek',
      '9 Days Manaslu Circuit Trek',
      'Manaslu Tsum Valley Trek 23 Days',
      'Tsum Valley Trek 13 Days'
    ],
    'MUSTANG REGION': [
      'Upper Mustang Trek',
      '14 Days Upper Mustang Trek',
      'Upper Mustang Jeep Tour 8-Day'
    ],
    'LANGTANG REGION': [
      '9 Days Langtang Valley Trek',
      '8 Days Langtang Valley Customizeable Trek',
      'Tamang Heritage & Langtang Valley Trek',
      'Tamang Heritage Trail – 7 Days',
      'Langtang Valley Trek – 12 Days',
      'Gosaikunda Lake Trek – 8 Days',
      '5 Days Gosaikunda Trek',
      '13 Days Langtang Valley Ganja La Pass Trek',
      '16 Days Langtang Valley and Gosaikunda'
    ],
    'DOLPO REGION': [
      '23 Days Upper Dolpo Trek'
    ],
    'KANCHENJUNGA REGION': [
      '20 Days Kanchenjunga Circuit Trek',
      '22 Days Kanchenjunga Circuit Trek'
    ],
    'DHAULAGIRI REGION': [
      '22 Day Dhaulagiri Circuit Trekking'
    ],
    'MAKALU REGION': [
      '19 Days Makalu Base Camp Trek'
    ]
  };

  const trekking = [
    {
      id: 1,
      title: "Everest Base Camp Trek",
      location: "Nepal",
      duration: "14 days",
      difficulty: "challenging",
      price: 1299,
      image: "/images/news/everest-expedition.jpg",
      description: "The ultimate trekking experience to the base of the world's highest mountain. Experience breathtaking views of the Himalayas.",
      highlights: ["Sherpa culture", "Tengboche Monastery", "Kala Patthar viewpoint", "EBC achievement"],
      included: ["Experienced guides", "Tea house accommodation", "All meals", "Permits"],
      rating: 4.9,
      reviews: 245,
      bestTime: "Mar-May, Sep-Nov"
    },
    {
      id: 2,
      title: "Annapurna Circuit Trek",
      location: "Nepal",
      duration: "16 days",
      difficulty: "moderate",
      price: 899,
      image: "/images/news/pexels-tobiasbjorkli-2104152.jpg",
      description: "A classic trek through diverse landscapes, from subtropical forests to high-altitude deserts.",
      highlights: ["Thorong La Pass", "Muktinath Temple", "Diverse landscapes", "Cultural villages"],
      included: ["Local guides", "Lodge accommodation", "Breakfast & dinner", "Transportation"],
      rating: 4.8,
      reviews: 189,
      bestTime: "Mar-May, Oct-Nov"
    },
    {
      id: 3,
      title: "Mount Kilimanjaro Trek",
      location: "Tanzania",
      duration: "7 days",
      difficulty: "moderate",
      price: 1599,
      image: "/images/news/pexels-tobiasbjorkli-2104152.jpg",
      description: "Climb Africa's highest peak through five distinct climate zones to reach Uhuru Peak.",
      highlights: ["Uhuru Peak summit", "Five climate zones", "Wildlife spotting", "Sunrise views"],
      included: ["Professional guides", "Camping equipment", "All meals", "Park fees"],
      rating: 4.7,
      reviews: 156,
      bestTime: "Jan-Mar, Jun-Oct"
    },
    {
      id: 4,
      title: "Torres del Paine W Trek",
      location: "Chile",
      duration: "5 days",
      difficulty: "moderate",
      price: 749,
      image: "/images/news/everest-expedition.jpg",
      description: "Explore Patagonia's most iconic peaks and pristine wilderness in Torres del Paine National Park.",
      highlights: ["Torres Base viewpoint", "French Valley", "Grey Glacier", "Patagonian wildlife"],
      included: ["Refugio accommodation", "Some meals", "Transportation", "Park entrance"],
      rating: 4.8,
      reviews: 98,
      bestTime: "Nov-Mar"
    },
    {
      id: 5,
      title: "Inca Trail to Machu Picchu",
      location: "Peru",
      duration: "4 days",
      difficulty: "challenging",
      price: 899,
      image: "/images/news/pexels-tobiasbjorkli-2104152.jpg",
      description: "Follow the ancient Inca pathway through cloud forests and archaeological sites to Machu Picchu.",
      highlights: ["Machu Picchu sunrise", "Dead Woman's Pass", "Inca ruins", "Cloud forests"],
      included: ["Expert guides", "Camping equipment", "All meals", "Train to Cusco"],
      rating: 4.9,
      reviews: 312,
      bestTime: "May-Sep"
    },
    {
      id: 6,
      title: "Mont Blanc Circuit",
      location: "France/Italy/Switzerland",
      duration: "11 days",
      difficulty: "challenging",
      price: 1199,
      image: "/images/news/everest-expedition.jpg",
      description: "Circle the highest peak in Western Europe through three countries with stunning Alpine scenery.",
      highlights: ["Mont Blanc views", "Alpine huts", "Three countries", "Chamonix valley"],
      included: ["Mountain huts", "Half board meals", "Luggage transfer", "Local guides"],
      rating: 4.7,
      reviews: 134,
      bestTime: "Jun-Sep"
    },
    {
      id: 7,
      title: "GR20 Corsica Trail",
      location: "France",
      duration: "15 days",
      difficulty: "extreme",
      price: 1399,
      image: "/images/news/pexels-tobiasbjorkli-2104152.jpg",
      description: "Europe's toughest long-distance trail across the rugged mountains of Corsica.",
      highlights: ["Technical terrain", "Crystal lakes", "Mountain peaks", "Wild camping"],
      included: ["Refuge accommodation", "Some meals", "Emergency support", "Route guidance"],
      rating: 4.6,
      reviews: 87,
      bestTime: "Jun-Sep"
    },
    {
      id: 8,
      title: "Dolomites Alta Via 1",
      location: "Italy",
      duration: "8 days",
      difficulty: "moderate",
      price: 899,
      image: "/images/news/everest-expedition.jpg",
      description: "Trek through the dramatic limestone peaks of the Italian Dolomites with spectacular mountain views.",
      highlights: ["Dramatic peaks", "Alpine meadows", "Mountain huts", "Via ferrata options"],
      included: ["Rifugio accommodation", "Half board meals", "Route maps", "Emergency support"],
      rating: 4.8,
      reviews: 156,
      bestTime: "Jun-Sep"
    }
  ];

  const filteredTreks = trekking.filter(trek => {
    const difficultyMatch = selectedDifficulty === 'all' || trek.difficulty === selectedDifficulty;
    const durationMatch = selectedDuration === 'all' || 
      (selectedDuration === 'short' && parseInt(trek.duration) <= 7) ||
      (selectedDuration === 'medium' && parseInt(trek.duration) > 7 && parseInt(trek.duration) <= 14) ||
      (selectedDuration === 'long' && parseInt(trek.duration) > 14);
    
    return difficultyMatch && durationMatch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'challenging': return 'bg-orange-100 text-orange-800';
      case 'extreme': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Full Page Hero Section */}
      <section 
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/news/pexels-andreimike-1271619.jpg')"
        }}
      >
        {/* Color Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Header */}
        <header className="relative z-20 flex items-center justify-between p-4 lg:p-6">
          {/* Logo */}
          <div className="text-white font-bold text-xl lg:text-2xl italic">
            Bromo
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <Link href="/" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Home</Link>
            <Link href="/trekking" className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium">Trekking</Link>
            <Link href="/tour" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Tour</Link>
            <Link href="/climbing" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Climbing</Link>
            <Link href="/tibet" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Tibet</Link>
            <Link href="/bhutan" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Bhutan</Link>
            <Link href="/company" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Company</Link>
            <Link href="/contact" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Contact</Link>
          </nav>
          
          {/* Book Now Button */}
          <button className="bg-green-500 text-white w-32 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors text-sm shadow-lg">
            Book Now
            <span className="bg-white text-green-500 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">→</span>
          </button>
        </header>
        
        {/* Hero Content - Full Height */}
        <div className="relative z-10 h-[calc(100vh-120px)] flex items-center justify-center text-center text-white px-4">
          <div className="max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
              <span className="text-sm lg:text-base font-medium">🏔️ Discover Epic Trekking Adventures</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light mb-8 leading-tight">
              Epic Trekking<br />
              <span className="italic font-normal">Adventures</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto mb-12 leading-relaxed">
              Discover the world&apos;s most spectacular trekking destinations with expert guides and create unforgettable memories in the mountains
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                Explore All Treks
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-gray-800 transition-colors">
                Watch Adventures
              </button>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories and Trekking Cards Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex gap-8">
            {/* Categories Sidebar - Left Corner */}
            <div className="w-80 flex-shrink-0">
              <div className="sticky top-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-orange-400 to-pink-400 p-4">
                    <h3 className="text-white font-bold text-lg flex items-center gap-2">
                      <span className="text-xl">🗺️</span>
                      Trek Regions
                    </h3>
                    <p className="text-white/80 text-sm">Choose your destination</p>
                  </div>
                  
                  <div className="p-4">
                    {/* All Regions - Simplified */}
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`w-full text-left p-4 rounded-lg mb-3 transition-all duration-300 flex items-center gap-3 ${
                        selectedCategory === 'all' 
                          ? 'bg-orange-100 border-2 border-orange-300 text-orange-700' 
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-2 border-transparent'
                      }`}
                    >
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <div>
                        <div className="font-semibold">All Regions</div>
                        <div className="text-sm opacity-70">View all available treks</div>
                      </div>
                    </button>

                    {/* Simplified Regional Categories */}
                    <div className="space-y-2">
                      {Object.entries(trekkingCategories).map(([region, treks]) => {
                        const regionName = region.replace(' REGION', '');
                        const isSelected = selectedCategory === region;
                        
                        return (
                          <div key={region}>
                            <button
                              onClick={() => setSelectedCategory(isSelected ? 'all' : region)}
                              className={`w-full text-left p-4 rounded-lg transition-all duration-300 flex items-center justify-between group ${
                                isSelected 
                                  ? 'bg-orange-100 border-2 border-orange-300 text-orange-700' 
                                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-2 border-transparent hover:border-gray-200'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full flex-shrink-0 ${
                                  region.includes('EVEREST') ? 'bg-gray-700' : 
                                   region.includes('ANNAPURNA') ? 'bg-green-600' :
                                   region.includes('MANASLU') ? 'bg-purple-600' :
                                   region.includes('MUSTANG') ? 'bg-orange-500' :
                                   region.includes('LANGTANG') ? 'bg-emerald-500' :
                                   region.includes('DOLPO') ? 'bg-teal-600' :
                                   region.includes('KANCHENJUNGA') ? 'bg-indigo-600' :
                                   region.includes('DHAULAGIRI') ? 'bg-red-600' :
                                   region.includes('MAKALU') ? 'bg-pink-600' : 'bg-gray-500'
                                }`}></div>
                                <div>
                                  <div className="font-semibold">{regionName}</div>
                                  <div className="text-sm opacity-70">{treks.length} treks</div>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  isSelected ? 'bg-orange-200 text-orange-800' : 'bg-gray-200 text-gray-600'
                                }`}>
                                  {treks.length}
                                </span>
                                <span className={`text-sm transition-transform duration-300 ${
                                  isSelected ? 'text-orange-600' : 'text-gray-400 group-hover:text-gray-600'
                                }`}>
                                  →
                                </span>
                              </div>
                            </button>
                            
                            {/* Individual Trek Cards for Selected Region */}
                            {isSelected && treks.length > 0 && (
                              <div className="mt-3 space-y-2 max-h-80 overflow-y-auto">
                                {treks.map((trek, index) => (
                                  <div key={index} className="ml-4 group">
                                    <div className="bg-white border border-gray-200 rounded-lg p-3 hover:border-orange-300 hover:shadow-sm transition-all duration-200 cursor-pointer">
                                      <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                          <div className="text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                                            {trek}
                                          </div>
                                          <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs text-gray-500">
                                              {trek.includes('5 Days') ? '5 Days' :
                                               trek.includes('6 Days') ? '6 Days' :
                                               trek.includes('7 Days') ? '7 Days' :
                                               trek.includes('9 Days') ? '9 Days' :
                                               trek.includes('10 Days') ? '10 Days' :
                                               trek.includes('11 Days') ? '11 Days' :
                                               trek.includes('12 Days') ? '12 Days' :
                                               trek.includes('13 Days') ? '13 Days' :
                                               trek.includes('14 Days') ? '14 Days' :
                                               trek.includes('17 Days') ? '17 Days' :
                                               trek.includes('20 Days') ? '20 Days' :
                                               trek.includes('21 Days') ? '21 Days' :
                                               '14 Days'}
                                            </span>
                                            <span className="text-xs text-gray-400">•</span>
                                            <span className="text-xs text-gray-500">
                                              {trek.includes('Helicopter') || trek.includes('Heli') ? 'Premium' :
                                               trek.includes('Luxury') || trek.includes('VVIP') ? 'Luxury' :
                                               trek.includes('Short') ? 'Quick' :
                                               trek.includes('Three High Passes') ? 'Challenging' :
                                               trek.includes('Classical') || trek.includes('Jiri') ? 'Classic' :
                                               'Standard'}
                                            </span>
                                          </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <div className="text-right">
                                            <div className="text-sm font-bold text-gray-900">
                                              ${trek.includes('Helicopter') || trek.includes('Heli') ? '2,499' :
                                                 trek.includes('Luxury') || trek.includes('VVIP') ? '1,899' :
                                                 trek.includes('Short') && (trek.includes('5 Days') || trek.includes('6 Days') || trek.includes('7 Days')) ? '899' :
                                                 trek.includes('Three High Passes') || trek.includes('21 Days') ? '1,699' :
                                                 '1,299'}
                                            </div>
                                            <div className="text-xs text-gray-500">per person</div>
                                          </div>
                                          <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors">
                                            View
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Quick Stats */}
                    <div className="mt-6 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <div className="text-sm font-medium text-blue-700 mb-1">Total Adventures</div>
                      <div className="text-xs text-blue-600">
                        {Object.values(trekkingCategories).reduce((total, treks) => total + treks.length, 0)} unique treks across {Object.keys(trekkingCategories).length} regions
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area - Right Side */}
            <div className="flex-1">
              {/* Content Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedCategory === 'all' ? 'All Trekking Adventures' : selectedCategory.replace(' REGION', '')}
                    </h2>
                    <p className="text-gray-600 mt-1">
                      Showing {filteredTreks.length} trek{filteredTreks.length !== 1 ? 's' : ''}
                      {selectedCategory !== 'all' && ` in ${selectedCategory.replace(' REGION', '')}`}
                    </p>
                  </div>
                  
                  {/* Sort Dropdown */}
                  <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500">
                    <option>Sort by Price</option>
                    <option>Sort by Duration</option>
                    <option>Sort by Rating</option>
                    <option>Sort by Popularity</option>
                  </select>
                </div>

                {/* Breadcrumb Navigation */}
                {selectedCategory !== 'all' && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <button 
                      onClick={() => setSelectedCategory('all')}
                      className="hover:text-orange-600 transition-colors"
                    >
                      All Regions
                    </button>
                    <span>›</span>
                    <span className="text-orange-600 font-medium">{selectedCategory.replace(' REGION', '')}</span>
                  </div>
                )}
              </div>

              {/* Trek Cards Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTreks.map((trek) => (
              <div key={trek.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group h-[520px] flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={trek.image}
                    alt={trek.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(trek.difficulty)}`}>
                      {trek.difficulty.charAt(0).toUpperCase() + trek.difficulty.slice(1)}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                    <span className="text-xs font-semibold text-gray-800">{trek.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-500">📍 {trek.location}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {trek.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                    {trek.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-sm ${i < Math.floor(trek.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {trek.rating} ({trek.reviews} reviews)
                    </span>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {trek.highlights.slice(0, 2).map((highlight, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs">
                          {highlight}
                        </span>
                      ))}
                      {trek.highlights.length > 2 && (
                        <span className="text-gray-500 text-xs">+{trek.highlights.length - 2} more</span>
                      )}
                    </div>
                  </div>

                  {/* Best Time */}
                  <div className="mb-4">
                    <span className="text-xs text-gray-500">Best time: {trek.bestTime}</span>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 mt-auto">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">${trek.price}</span>
                      <span className="text-gray-500 text-sm">/person</span>
                    </div>
                    <button className="bg-green-500 text-white w-28 py-2.5 rounded-full font-semibold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-md">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
              </div>

              {/* No Results Message */}
              {filteredTreks.length === 0 && (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🏔️</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No treks found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your filters to see more options</p>
                  <button 
                    onClick={() => {
                      setSelectedDifficulty('all');
                      setSelectedDuration('all');
                      setSelectedCategory('all');
                    }}
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* See More Treks Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-light text-gray-800 mb-6">
              More <span className="italic font-normal">Epic Treks</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover additional trekking adventures waiting for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Annapurna Circuit Trek */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 bg-gradient-to-br from-blue-400 to-blue-600">
                <div className="absolute top-4 left-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Popular
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-white text-sm font-medium bg-black/20 px-2 py-1 rounded">
                  14 days
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏔️</div>
                    <h3 className="text-lg font-bold">Annapurna Circuit</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400 text-sm">
                    {"★".repeat(5)}
                  </div>
                  <span className="text-gray-600 text-sm ml-2">(4.8/5)</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">Classic trek through diverse landscapes and traditional villages</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">$899</span>
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-all duration-300 shadow-md">
                    Book Now
                  </button>
                </div>
              </div>
            </div>

            {/* Mount Kilimanjaro Trek */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 bg-gradient-to-br from-orange-400 to-red-500">
                <div className="absolute top-4 left-4">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Challenging
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-white text-sm font-medium bg-black/20 px-2 py-1 rounded">
                  7 days
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-4xl mb-2">⛰️</div>
                    <h3 className="text-lg font-bold">Kilimanjaro Trek</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400 text-sm">
                    {"★".repeat(5)}
                  </div>
                  <span className="text-gray-600 text-sm ml-2">(4.9/5)</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">Climb Africa&apos;s highest peak through stunning climate zones</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">$1599</span>
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-all duration-300 shadow-md">
                    Book Now
                  </button>
                </div>
              </div>
            </div>

            {/* Torres del Paine Trek */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 bg-gradient-to-br from-purple-400 to-blue-500">
                <div className="absolute top-4 left-4">
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Moderate
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-white text-sm font-medium bg-black/20 px-2 py-1 rounded">
                  5 days
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🗻</div>
                    <h3 className="text-lg font-bold">Torres del Paine</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400 text-sm">
                    {"★".repeat(4)}
                    <span className="text-gray-300">★</span>
                  </div>
                  <span className="text-gray-600 text-sm ml-2">(4.6/5)</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">Explore Patagonia&apos;s dramatic towers and pristine wilderness</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">$749</span>
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-all duration-300 shadow-md">
                    Book Now
                  </button>
                </div>
              </div>
            </div>

            {/* Inca Trail to Machu Picchu */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 bg-gradient-to-br from-green-400 to-teal-500">
                <div className="absolute top-4 left-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Historic
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-white text-sm font-medium bg-black/20 px-2 py-1 rounded">
                  4 days
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏛️</div>
                    <h3 className="text-lg font-bold">Inca Trail</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400 text-sm">
                    {"★".repeat(5)}
                  </div>
                  <span className="text-gray-600 text-sm ml-2">(4.8/5)</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">Follow ancient pathways to reach Machu Picchu at sunrise</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">$899</span>
                    <span className="text-gray-500 text-sm">/person</span>
                  </div>
                  <button className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-all duration-300 shadow-md">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-orange-400 via-pink-400 to-blue-400 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-orange-500 hover:via-pink-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-lg">
              View All Treks
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-orange-400 via-pink-400 to-blue-500">
        <div className="max-w-4xl mx-auto text-center px-4 lg:px-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of satisfied trekkers who have experienced the journey of a lifetime with us
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              View All Packages
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors">
              Contact Expert
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}