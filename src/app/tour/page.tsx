'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function TourPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Tour Categories Data
  const tourCategories = {
    'HIKING IN NEPAL': [
      'Chisapani Nagarkot Hiking 5 Days',
      'Nagarkot Chisapani Hiking 3 Days',
      'Kathmandu Tour With Day Hike 5 Days',
      '9 Day Shivapuri – Nagarkot – Dhulikhel – Namobuddha – Panauti Hiking'
    ],
    'PACKAGE TOURS': [
      '8-Days Muktinath Tour',
      '7 Days Muktinath Pilgrimage Tour',
      'Kathmandu Valley Tour',
      'Kathmandu, Pokhara & Chitwa tour 8 Days',
      'City Tour Nepal – Kathmandu, Pokhara, and Chitwan',
      'Kathmandu and Pokhara Tour 5 Days',
      'Nagarkot Sunrise Tour',
      'Kathmandu and Lumbini Tours',
      '5 Days Janakpur Tour'
    ],
    'HELICOPTER TOURS': [
      'Everest Helicopter Tours',
      'Everest Helicopter Tour 3 Days',
      'Langtang & Gosaikunda Helicopter Tours 3 Days',
      'Annapurna Base Camp Helicopter Tour',
      'Muktinath Helicopter Tour'
    ]
  };

  // Sample tour packages
  const tourPackages = [
    {
      id: 1,
      title: "Kathmandu Valley Cultural Heritage Tour",
      duration: "3 Days",
      difficulty: "Easy",
      category: "Cultural",
      price: "$299",
      image: "/images/news/pexels-andreimike-1271619.jpg",
      description: "Explore ancient temples, palaces, and traditional architecture in Kathmandu Valley with expert guides.",
      highlights: ["Pashupatinath Temple", "Boudhanath Stupa", "Patan Durbar Square", "Traditional crafts"]
    },
    {
      id: 2,
      title: "Mount Bromo Sunrise Adventure Tour",
      duration: "2 Days",
      difficulty: "Moderate",
      category: "Adventure",
      price: "$199",
      image: "/images/news/climbing-tips.jpg",
      description: "Witness spectacular sunrise views over the volcanic landscape of Mount Bromo.",
      highlights: ["Sunrise viewpoint", "Volcanic crater", "Traditional villages", "4WD adventure"]
    },
    {
      id: 3,
      title: "Chitwan Wildlife Safari Tour",
      duration: "4 Days",
      difficulty: "Easy",
      category: "Nature",
      price: "$399",
      image: "/images/news/safety-guidelines.jpg",
      description: "Experience diverse wildlife including rhinos, tigers, and exotic birds in Chitwan National Park.",
      highlights: ["Jeep safari", "Canoe ride", "Elephant encounter", "Bird watching"]
    },
    {
      id: 4,
      title: "Luxury Himalayan Experience",
      duration: "5 Days",
      difficulty: "Easy",
      category: "Luxury",
      price: "$899",
      image: "/images/news/weather-forecast.jpg",
      description: "Premium comfort with helicopter tours, luxury accommodations, and private guides.",
      highlights: ["Helicopter tours", "5-star hotels", "Private guide", "Gourmet dining"]
    },
    {
      id: 5,
      title: "Lumbini Pilgrimage Tour",
      duration: "4 Days",
      difficulty: "Easy",
      category: "Cultural",
      price: "$349",
      image: "/images/news/pexels-freestockpro-2166553.jpg",
      description: "Visit the birthplace of Buddha and explore sacred monasteries and temples.",
      highlights: ["Maya Devi Temple", "Sacred garden", "International monasteries", "Peace pagoda"]
    },
    {
      id: 6,
      title: "Pokhara Adventure Package",
      duration: "3 Days",
      difficulty: "Moderate",
      category: "Adventure",
      price: "$279",
      image: "/images/news/pexels-tobiasbjorkli-2104152.jpg",
      description: "Adventure activities around beautiful Pokhara with lake and mountain views.",
      highlights: ["Paragliding", "Boat rides", "Cave exploration", "Mountain views"]
    }
  ];

  const filteredPackages = tourPackages.filter(pkg => {
    return (selectedDifficulty === 'all' || pkg.difficulty.toLowerCase() === selectedDifficulty) &&
           (selectedDuration === 'all' || 
            (selectedDuration === 'short' && parseInt(pkg.duration) <= 3) ||
            (selectedDuration === 'medium' && parseInt(pkg.duration) >= 4 && parseInt(pkg.duration) <= 6) ||
            (selectedDuration === 'long' && parseInt(pkg.duration) > 6)) &&
           (selectedCategory === 'all' || pkg.category.toLowerCase() === selectedCategory);
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Keep existing but update button */}
      <main className="relative h-screen overflow-hidden bg-gradient-to-br from-orange-400 via-pink-400 to-blue-500">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center"></div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/30 via-pink-500/20 to-blue-600/30"></div>
        
        {/* Header */}
        <header className="relative z-20 flex items-center justify-between p-4 lg:p-6">
          <div className="text-white font-bold text-xl lg:text-2xl italic">Bromo</div>
          
          <nav className="hidden md:flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <Link href="/" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Home</Link>
            <Link href="/trekking" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Trekking</Link>
            <Link href="/tour" className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium">Tour</Link>
            <Link href="/climbing" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Climbing</Link>
            <Link href="/tibet" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Tibet</Link>
            <Link href="/bhutan" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Bhutan</Link>
            <Link href="/company" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Company</Link>
            <Link href="/contact" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Contact</Link>
          </nav>
          
          <button className="bg-green-500 text-white w-32 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors text-sm shadow-lg">
            Book Now
            <span className="bg-white text-green-500 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">→</span>
          </button>
        </header>

        <div className="relative z-10 px-4 lg:px-6 h-[calc(100vh-120px)] flex items-center">
          <div className="max-w-7xl mx-auto w-full text-center text-white">
            <h1 className="text-5xl lg:text-7xl font-light mb-8 leading-tight">
              Guided <span className="text-orange-400">Tours</span><br />
              & Expeditions
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90">
              Expertly crafted journeys to the most spectacular destinations
            </p>
          </div>
        </div>
      </main>

      {/* Categories and Tour Packages Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex gap-8">
            {/* Categories Sidebar */}
            <div className="w-80 flex-shrink-0">
              <div className="sticky top-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-orange-400 to-pink-400 p-4">
                    <h2 className="text-white font-semibold text-lg">Tour Categories</h2>
                  </div>
                  
                  {/* Categories List */}
                  <div className="p-4 space-y-4">
                    {Object.entries(tourCategories).map(([category, tours], index) => {
                      const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500'];
                      return (
                        <div key={category} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`w-6 h-6 ${colors[index]} rounded-full flex items-center justify-center`}></div>
                            <h3 className="font-medium text-gray-800 text-sm">{category}</h3>
                          </div>
                          <div className="space-y-1 ml-9">
                            {tours.slice(0, 4).map((tour, tourIndex) => (
                              <div key={tourIndex} className="text-xs text-gray-600 hover:text-orange-500 cursor-pointer">
                                {tour}
                              </div>
                            ))}
                            {tours.length > 4 && (
                              <div className="text-xs text-orange-500 font-medium cursor-pointer">
                                +{tours.length - 4} more tours
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 mt-6 overflow-hidden">
                  <div className="bg-gray-50 p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-800">Filter Tours</h3>
                  </div>
                  <div className="p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                      <select 
                        value={selectedDifficulty}
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="all">All Levels</option>
                        <option value="easy">Easy</option>
                        <option value="moderate">Moderate</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                      <select 
                        value={selectedDuration}
                        onChange={(e) => setSelectedDuration(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="all">All Durations</option>
                        <option value="short">1-3 Days</option>
                        <option value="medium">4-6 Days</option>
                        <option value="long">7+ Days</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                      <select 
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="all">All Categories</option>
                        <option value="cultural">Cultural</option>
                        <option value="adventure">Adventure</option>
                        <option value="nature">Nature</option>
                        <option value="luxury">Luxury</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Available Tour Packages</h2>
                <p className="text-gray-600">Discover amazing tour experiences with expert guides</p>
              </div>

              {/* Tour Cards Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredPackages.map((pkg) => (
                  <div key={pkg.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                        {pkg.category}
                      </div>
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        {pkg.price}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">{pkg.title}</h3>
                      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          {pkg.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          {pkg.difficulty}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{pkg.description}</p>
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-800 mb-2 text-sm">Tour Highlights:</h4>
                        <div className="flex flex-wrap gap-2">
                          {pkg.highlights.map((highlight, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button className="bg-green-500 text-white w-28 py-2 rounded-full font-semibold hover:bg-green-600 transition-colors text-sm">
                        Book Tour
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredPackages.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No tours match your current filters.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}