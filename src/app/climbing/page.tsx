'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ClimbingPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Climbing Categories Data
  const climbingCategories = {
    'PEAK CLIMBING': [
      'Island Peak Climbing 18 Days',
      'Mera Peak Climbing 17 Days',
      'Lobuche East Peak Climbing 16 Days',
      'Pisang Peak Climbing 15 Days',
      'Chulu West Peak Climbing 18 Days',
      'Aconcagua Expedition 22 Days',
      'Kilimanjaro Climbing 8 Days',
      'Ama Dablam Expedition 35 Days'
    ],
    'ROCK CLIMBING': [
      'Nagarjun Rock Climbing 1 Day',
      'Hattiban Rock Climbing 1 Day',
      'Advanced Rock Climbing Course 5 Days',
      'Beginner Rock Climbing Course 3 Days',
      'Sport Climbing Adventure 2 Days',
      'Traditional Climbing Course 4 Days',
      'Multi-pitch Climbing 2 Days',
      'Bouldering Experience 1 Day'
    ],
    'ICE CLIMBING': [
      'Everest Base Camp Ice Climbing 21 Days',
      'Thorong Peak Ice Climbing 15 Days',
      'Ice Climbing Course 7 Days',
      'Frozen Waterfall Climbing 3 Days',
      'Advanced Ice Techniques 5 Days',
      'Winter Climbing Expedition 12 Days'
    ],
    'MOUNTAINEERING': [
      'Everest Expedition 65 Days',
      'Cho Oyu Expedition 45 Days',
      'Manaslu Expedition 50 Days',
      'Dhaulagiri Expedition 45 Days',
      'Annapurna I Expedition 55 Days',
      'Basic Mountaineering Course 14 Days',
      'Advanced Mountaineering 21 Days',
      'Alpine Style Climbing 18 Days'
    ]
  };

  // Sample climbing packages
  const climbingPackages = [
    {
      id: 1,
      title: "Island Peak Climbing Expedition",
      duration: "18 Days",
      difficulty: "Hard",
      category: "Peak",
      price: "$2,999",
      image: "/images/news/climbing-tips.jpg",
      description: "Technical climbing on one of Nepal's most popular trekking peaks with stunning Himalayan views.",
      highlights: ["6,189m summit", "Technical climbing", "Everest views", "Acclimatization treks"]
    },
    {
      id: 2,
      title: "Mera Peak Climbing Adventure",
      duration: "17 Days",
      difficulty: "Moderate",
      category: "Peak",
      price: "$2,799",
      image: "/images/news/pexels-tobiasbjorkli-2104152.jpg",
      description: "Nepal's highest trekking peak offering incredible panoramic views of five 8000m peaks.",
      highlights: ["6,476m summit", "Five 8000m views", "Remote valleys", "Cultural experience"]
    },
    {
      id: 3,
      title: "Rock Climbing Course - Beginner",
      duration: "3 Days",
      difficulty: "Easy",
      category: "Rock",
      price: "$199",
      image: "/images/news/safety-guidelines.jpg",
      description: "Learn fundamental rock climbing techniques with certified instructors in scenic locations.",
      highlights: ["Basic techniques", "Safety training", "Equipment included", "Certification"]
    },
    {
      id: 4,
      title: "Everest Base Camp Ice Climbing",
      duration: "21 Days",
      difficulty: "Hard",
      category: "Ice",
      price: "$3,499",
      image: "/images/news/everest-expedition.jpg",
      description: "Advanced ice climbing expedition combining EBC trek with technical ice climbing training.",
      highlights: ["Ice climbing training", "EBC trek", "Technical skills", "Expert guides"]
    },
    {
      id: 5,
      title: "Basic Mountaineering Course",
      duration: "14 Days",
      difficulty: "Moderate",
      category: "Mountaineering",
      price: "$1,899",
      image: "/images/news/weather-forecast.jpg",
      description: "Comprehensive mountaineering course covering essential skills for high-altitude climbing.",
      highlights: ["Rope techniques", "Crevasse rescue", "Glacier travel", "High altitude"]
    },
    {
      id: 6,
      title: "Lobuche East Peak Climbing",
      duration: "16 Days",
      difficulty: "Hard",
      category: "Peak",
      price: "$2,899",
      image: "/images/news/pexels-andreimike-1271619.jpg",
      description: "Technical peak climbing with spectacular views of Everest, Lhotse, and Ama Dablam.",
      highlights: ["6,119m summit", "Technical climbing", "Everest region", "Alpine style"]
    }
  ];

  const filteredPackages = climbingPackages.filter(pkg => {
    return (selectedDifficulty === 'all' || pkg.difficulty.toLowerCase() === selectedDifficulty) &&
           (selectedDuration === 'all' || 
            (selectedDuration === 'short' && parseInt(pkg.duration) <= 7) ||
            (selectedDuration === 'medium' && parseInt(pkg.duration) >= 8 && parseInt(pkg.duration) <= 20) ||
            (selectedDuration === 'long' && parseInt(pkg.duration) > 20)) &&
           (selectedCategory === 'all' || pkg.category.toLowerCase() === selectedCategory);
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <main className="relative h-screen overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/news/pexels-tobiasbjorkli-2104152.jpg')"
          }}
        ></div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <header className="relative z-20 flex items-center justify-between p-4 lg:p-6">
          <div className="text-white font-bold text-xl lg:text-2xl italic">Bromo</div>
          
          <nav className="hidden md:flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <Link href="/" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Home</Link>
            <Link href="/trekking" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Trekking</Link>
            <Link href="/tour" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Tour</Link>
            <Link href="/climbing" className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium">Climbing</Link>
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
              Rock <span className="text-red-400">Climbing</span><br />
              & Mountaineering
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90">
              Challenge yourself on vertical adventures and summit expeditions
            </p>
          </div>
        </div>
      </main>

      {/* Categories and Climbing Packages Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex gap-8">
            {/* Categories Sidebar */}
            <div className="w-80 flex-shrink-0">
              <div className="sticky top-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-red-400 to-orange-400 p-4">
                    <h2 className="text-white font-semibold text-lg">Climbing Categories</h2>
                  </div>
                  
                  {/* Categories List */}
                  <div className="p-4 space-y-4">
                    {Object.entries(climbingCategories).map(([category, climbs], index) => {
                      const colors = ['bg-red-500', 'bg-orange-500', 'bg-blue-500', 'bg-purple-500'];
                      return (
                        <div key={category} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`w-6 h-6 ${colors[index]} rounded-full flex items-center justify-center`}></div>
                            <h3 className="font-medium text-gray-800 text-sm">{category}</h3>
                          </div>
                          <div className="space-y-1 ml-9">
                            {climbs.slice(0, 4).map((climb, climbIndex) => (
                              <div key={climbIndex} className="text-xs text-gray-600 hover:text-red-500 cursor-pointer">
                                {climb}
                              </div>
                            ))}
                            {climbs.length > 4 && (
                              <div className="text-xs text-red-500 font-medium cursor-pointer">
                                +{climbs.length - 4} more expeditions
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
                    <h3 className="font-semibold text-gray-800">Filter Climbs</h3>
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
                        <option value="short">1-7 Days</option>
                        <option value="medium">8-20 Days</option>
                        <option value="long">21+ Days</option>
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
                        <option value="peak">Peak Climbing</option>
                        <option value="rock">Rock Climbing</option>
                        <option value="ice">Ice Climbing</option>
                        <option value="mountaineering">Mountaineering</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Climbing Expeditions</h2>
                <p className="text-gray-600">Challenge yourself with our expertly guided climbing adventures</p>
              </div>

              {/* Climbing Cards Grid */}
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
                          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                          {pkg.difficulty}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{pkg.description}</p>
                      <div className="mb-4">
                        <h4 className="font-medium text-gray-800 mb-2 text-sm">Expedition Highlights:</h4>
                        <div className="flex flex-wrap gap-2">
                          {pkg.highlights.map((highlight, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs">
                              {highlight}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button className="bg-green-500 text-white w-28 py-2 rounded-full font-semibold hover:bg-green-600 transition-colors text-sm">
                        Book Climb
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredPackages.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No climbing expeditions match your current filters.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}