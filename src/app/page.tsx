'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [flippedTestimonials, setFlippedTestimonials] = useState<number[]>([]);
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cardWidth, setCardWidth] = useState(320); // Width of each card + gap

  // Testimonials data - 10 different testimonials (5 for front, 5 for back)
  const testimonials = [
    // Front side testimonials (0-4)
    { name: "Sarah Johnson", location: "New York, USA", text: "Amazing trip to Nepal! The guides were professional and the views were breathtaking. Highly recommend!", rating: 5, image: "🏔️" },
    { name: "Michael Chen", location: "Singapore", text: "Best adventure experience ever! The team made sure we were safe and comfortable throughout the journey.", rating: 5, image: "🌍" },
    { name: "Emily Rodriguez", location: "Madrid, Spain", text: "Professional service and excellent organization. The itinerary was perfect for our group needs.", rating: 5, image: "⭐" },
    { name: "David Thompson", location: "London, UK", text: "Incredible memories made! The photography opportunities were endless and the service was top-notch.", rating: 5, image: "📸" },
    { name: "Lisa Wang", location: "Toronto, Canada", text: "Outstanding customer service from booking to return. Every detail was handled professionally and with care.", rating: 5, image: "🍁" },
    
    // Back side testimonials (5-9) - completely different people
    { name: "Carlos Santos", location: "São Paulo, Brazil", text: "Adventure of a lifetime! The trek was challenging but achievable with excellent support from the team.", rating: 5, image: "🌳" },
    { name: "Yuki Tanaka", location: "Tokyo, Japan", text: "Perfectly organized tour with attention to detail. The logistics were flawless from start to finish.", rating: 5, image: "🗾" },
    { name: "Marie Dubois", location: "Paris, France", text: "Exceptional experience with knowledgeable guides. The historical insights added so much depth to our journey.", rating: 5, image: "🗼" },
    { name: "Ahmed Hassan", location: "Dubai, UAE", text: "Luxury service meets adventure perfectly. The balance of comfort and excitement was absolutely ideal.", rating: 5, image: "🏜️" },
    { name: "Grace Kim", location: "Seoul, South Korea", text: "Solo female traveler felt completely safe. The guides were respectful and the group was very welcoming.", rating: 5, image: "🌸" }
  ];

  // Auto-flip effect for hero cards
  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 4);
      setFlippedCards(prev => 
        prev.includes(randomIndex) 
          ? prev.filter(i => i !== randomIndex)
          : [...prev, randomIndex]
      );
    }, 2000); // Flip every 2 seconds

    return () => clearInterval(interval);
  }, []);

  // Auto-flip effect for testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 5); // Only 5 cards
      setFlippedTestimonials(prev => 
        prev.includes(randomIndex) 
          ? prev.filter(i => i !== randomIndex)
          : [...prev, randomIndex]
      );
    }, 3000); // Flip every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Auto-scroll effect for packages
  useEffect(() => {
    let animationFrame: number;
    let lastTime = 0;
    const scrollSpeed = 0.2; // Slower, more elegant scrolling
    
    const animate = (currentTime: number) => {
      if (!isHovered && scrollContainerRef.current) {
        const deltaTime = currentTime - lastTime;
        
        setScrollPosition(prev => {
          const container = scrollContainerRef.current;
          if (!container) return prev;
          
          const maxScroll = container.scrollWidth - container.clientWidth;
          // Smooth easing function for elegant motion
          const increment = scrollSpeed * deltaTime * (1 + Math.sin(currentTime * 0.001) * 0.1);
          const newPosition = prev + increment;
          
          // Smooth reset with fade effect
          if (newPosition >= maxScroll) {
            container.style.transition = 'transform 0.5s ease-out';
            container.scrollTo({ left: 0, behavior: 'auto' });
            setTimeout(() => {
              container.style.transition = '';
            }, 500);
            return 0;
          }
          
          container.scrollTo({ left: newPosition, behavior: 'auto' });
          return newPosition;
        });
        
        lastTime = currentTime;
      }
      
      animationFrame = requestAnimationFrame(animate);
    };
    
    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isHovered]);

  // Measure card width on mount
  useEffect(() => {
    const measureCardWidth = () => {
      if (scrollContainerRef.current) {
        const firstCard = scrollContainerRef.current.querySelector('.package-card');
        if (firstCard) {
          const cardRect = firstCard.getBoundingClientRect();
          setCardWidth(cardRect.width + 24); // width + gap
        }
      }
    };

    measureCardWidth();
    window.addEventListener('resize', measureCardWidth);
    return () => window.removeEventListener('resize', measureCardWidth);
  }, []);

  const toggleFlip = (index: number) => {
    setFlippedCards(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const cardData = [
    {
      front: { bg: 'from-blue-400 to-purple-500', image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
      back: { bg: 'from-purple-600 to-blue-600', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
    },
    {
      front: { bg: 'from-green-400 to-teal-500', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
      back: { bg: 'from-teal-600 to-green-600', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
    },
    {
      front: { bg: 'from-yellow-400 to-orange-500', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
      back: { bg: 'from-orange-600 to-yellow-600', image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
    },
    {
      front: { bg: 'from-purple-400 to-pink-500', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
      back: { bg: 'from-pink-600 to-purple-600', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
    }
  ];

  return (
    <div>
      <main className="relative h-screen overflow-hidden bg-gradient-to-br from-orange-400 via-pink-400 to-blue-500">
      {/* Background Mountains Image */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center"></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/30 via-pink-500/20 to-blue-600/30"></div>
      
      {/* Header */}
      <header className="relative z-20 flex items-center justify-between p-4 lg:p-6">
        {/* Logo */}
        <div className="text-white font-bold text-xl lg:text-2xl italic">
          Bromo
        </div>
        
        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
          <Link href="/" className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium">Home</Link>
          <Link href="/tourism" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Tourism</Link>
          <Link href="/trekking" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Trekking</Link>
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

      {/* Main Content */}
      <div className="relative z-10 px-4 lg:px-6 h-[calc(100vh-120px)] flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-6 items-center h-full">
            
            {/* Left Info Card - Positioned Lower */}
            <div className="lg:col-span-3 flex flex-col justify-end h-[calc(100%+4rem)]">
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-4 lg:p-6 text-white mt-auto -mb-8">
                <h3 className="text-base lg:text-lg font-semibold mb-2">Magic of East Java Tour</h3>
                <p className="text-xs lg:text-sm opacity-90 mb-3">24 July 2024</p>
                
                {/* Avatar Stack */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-orange-400 border-2 border-white"></div>
                    <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-blue-400 border-2 border-white"></div>
                    <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-green-400 border-2 border-white"></div>
                  </div>
                  <span className="text-xs lg:text-sm opacity-90">+32 People Joined</span>
                </div>
                
                <p className="text-xs lg:text-sm opacity-90 mb-4">
                  Immerse yourself in the stunning beauty of East Java with our iconic Mount Bromo.
                </p>
                
                <button className="bg-green-500 text-white w-32 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors text-sm shadow-lg">
                  Book Now
                </button>
              </div>
            </div>

            {/* Center Content */}
            <div className="lg:col-span-6 text-center text-white">
              {/* Badge */}
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-3 py-2 mb-6">
                <span className="text-xs lg:text-sm font-medium">Experience the Magic of East Java</span>
              </div>
              
              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-light mb-6 leading-tight">
                Unforgettable Mount<br />
                Bromo <span className="italic font-normal">Sunrise Tour</span>
              </h1>
            </div>

            {/* Right Cards */}
            <div className="lg:col-span-3 flex flex-col gap-3 h-full justify-center">
              {/* Sunrise View Point Card */}
              <div className="bg-white/20 backdrop-blur-lg rounded-xl overflow-hidden">
                <div className="h-20 lg:h-24 bg-gradient-to-br from-orange-400 to-pink-400 relative">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')] bg-cover bg-center"></div>
                </div>
                <div className="p-3 text-white">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-semibold text-sm">Sunrise View Point</h4>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded">02:30</span>
                  </div>
                  <p className="text-xs opacity-90">
                    Arrive at Sukapura Village and head to Sunrise View Point by using 4WD Jeep.
                  </p>
                </div>
              </div>

              {/* Additional Tour Cards with Flip Animation */}
              <div className="grid grid-cols-2 gap-2">
                {cardData.map((card, index) => (
                  <div 
                    key={index}
                    className="relative h-16 lg:h-20 cursor-pointer perspective-1000"
                    onClick={() => toggleFlip(index)}
                  >
                    <div className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
                      flippedCards.includes(index) ? 'rotate-y-180' : ''
                    }`}>
                      {/* Front Side */}
                      <div className="absolute inset-0 backface-hidden rounded-lg overflow-hidden">
                        <div className={`w-full h-full bg-gradient-to-br ${card.front.bg} relative`}>
                          <div 
                            className="absolute inset-0 bg-cover bg-center opacity-70"
                            style={{ backgroundImage: `url(${card.front.image})` }}
                          ></div>
                          <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>
                        </div>
                      </div>
                      
                      {/* Back Side */}
                      <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-lg overflow-hidden">
                        <div className={`w-full h-full bg-gradient-to-br ${card.back.bg} relative`}>
                          <div 
                            className="absolute inset-0 bg-cover bg-center opacity-70"
                            style={{ backgroundImage: `url(${card.back.image})` }}
                          ></div>
                          <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 text-white z-20">
        <span className="text-xl lg:text-2xl font-bold">01</span>
        <span className="text-base lg:text-lg opacity-60">/05</span>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 w-48 lg:w-64 h-1 bg-white/30 rounded-full z-20">
        <div className="w-1/5 h-1 bg-white rounded-full"></div>
      </div>
    </main>

    {/* Stats Section */}
    <section className="py-8 bg-gradient-to-br from-orange-400 via-pink-400 to-blue-500 relative">
      {/* Subtle overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-pink-500/10 to-blue-600/20"></div>
      
      <div className="max-w-7xl mx-auto px-4 lg:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          
          <div className="text-center group">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30 hover:bg-white/30 transition-all duration-300">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-1">1000+</div>
              <div className="text-xs lg:text-sm text-white/90 font-medium">Happy Travelers</div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30 hover:bg-white/30 transition-all duration-300">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-1">50+</div>
              <div className="text-xs lg:text-sm text-white/90 font-medium">Destinations</div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30 hover:bg-white/30 transition-all duration-300">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-1">15+</div>
              <div className="text-xs lg:text-sm text-white/90 font-medium">Years Experience</div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30 hover:bg-white/30 transition-all duration-300">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-xs lg:text-sm text-white/90 font-medium">Customer Support</div>
            </div>
          </div>
          
        </div>
      </div>
    </section>

  {/* Our Services Section */}
  <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-gray-800 mb-6">
            Why Choose Our <span className="italic font-normal">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive support and premium quality in every aspect of your travel experience
          </p>
        </div>

        {/* Service Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto">
              🏔️
            </div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Expert Local Guides</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Certified professionals with deep local knowledge and years of experience</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto">
              🛡️
            </div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Safety Guaranteed</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Comprehensive insurance coverage and emergency support 24/7</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto">
              🌟
            </div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Premium Quality</h4>
            <p className="text-gray-600 text-sm leading-relaxed">High-standard accommodations and carefully selected tour experiences</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto">
              💚
            </div>
            <h4 className="font-semibold text-gray-800 mb-4 text-lg">Eco-Responsible</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Sustainable tourism practices that protect local environments</p>
          </div>
        </div>

        {/* Service Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Adventure Trekking */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:scale-105 shadow-sm text-center h-[420px] flex flex-col">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                🥾
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Adventure Trekking</h3>
              <p className="text-gray-600 mb-6 flex-grow">Epic mountain adventures from beginner trails to extreme expeditions across the Himalayas and beyond</p>
              <ul className="text-gray-500 text-sm space-y-2 mb-6 text-center">
                <li>• Everest Base Camp Trek</li>
                <li>• Annapurna Circuit</li>
                <li>• Mount Kilimanjaro</li>
              </ul>
              <div className="flex items-center justify-between mt-auto">
                <div className="text-gray-800 font-bold">From $590</div>
                <button className="bg-green-500 text-white w-28 py-2.5 rounded-full hover:bg-green-600 transition-colors duration-300 text-sm font-semibold shadow-md">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Mount Bromo Tours */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:scale-105 shadow-sm text-center h-[420px] flex flex-col">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                🌋
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Mount Bromo Tours</h3>
              <p className="text-gray-600 mb-6 flex-grow">Experience the magical sunrise over East Java&apos;s most iconic volcanic landscape with our expert guides</p>
              <ul className="text-gray-500 text-sm space-y-2 mb-6 text-center">
                <li>• Sunrise Photography Tour</li>
                <li>• 4WD Jeep Adventure</li>
                <li>• Cultural Village Visit</li>
              </ul>
              <div className="flex items-center justify-between mt-auto">
                <div className="text-gray-800 font-bold">From $89</div>
                <button className="bg-green-500 text-white w-28 py-2.5 rounded-full hover:bg-green-600 transition-colors duration-300 text-sm font-semibold shadow-md">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Cultural Tours */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:scale-105 shadow-sm text-center h-[420px] flex flex-col">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                🏛️
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Cultural Tours</h3>
              <p className="text-gray-600 mb-6 flex-grow">Immerse yourself in rich traditions and ancient heritage across Tibet, Bhutan, and Indonesia</p>
              <ul className="text-gray-500 text-sm space-y-2 mb-6 text-center">
                <li>• Tibetan Monastery Tours</li>
                <li>• Bhutan Cultural Heritage</li>
                <li>• Java Temple Exploration</li>
              </ul>
              <div className="flex items-center justify-between mt-auto">
                <div className="text-gray-800 font-bold">From $290</div>
                <button className="bg-green-500 text-white w-28 py-2.5 rounded-full hover:bg-green-600 transition-colors duration-300 text-sm font-semibold shadow-md">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Rock Climbing */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:scale-105 shadow-sm text-center h-[420px] flex flex-col">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                🧗
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Rock Climbing</h3>
              <p className="text-gray-600 mb-6 flex-grow">Challenge yourself with world-class climbing routes suitable for beginners to advanced climbers</p>
              <ul className="text-gray-500 text-sm space-y-2 mb-6 text-center">
                <li>• Indoor Training Sessions</li>
                <li>• Outdoor Cliff Climbing</li>
                <li>• Equipment & Safety Training</li>
              </ul>
              <div className="flex items-center justify-between mt-auto">
                <div className="text-gray-800 font-bold">From $190</div>
                <button className="bg-green-500 text-white w-28 py-2.5 rounded-full hover:bg-green-600 transition-colors duration-300 text-sm font-semibold shadow-md">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Luxury Tours */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:scale-105 shadow-sm text-center h-[420px] flex flex-col">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                💎
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Luxury Tours</h3>
              <p className="text-gray-600 mb-6 flex-grow">Premium travel experiences with 5-star accommodations and personalized service throughout</p>
              <ul className="text-gray-500 text-sm space-y-2 mb-6 text-center">
                <li>• 5-Star Hotel Stays</li>
                <li>• Private Transportation</li>
                <li>• Exclusive Access Tours</li>
              </ul>
              <div className="flex items-center justify-between mt-auto">
                <div className="text-gray-800 font-bold">From $890</div>
                <button className="bg-green-500 text-white w-28 py-2.5 rounded-full hover:bg-green-600 transition-colors duration-300 text-sm font-semibold shadow-md">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Group Tours */}
          <div className="group cursor-pointer">
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:scale-105 shadow-sm text-center h-[420px] flex flex-col">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 text-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                👥
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Group Tours</h3>
              <p className="text-gray-600 mb-6 flex-grow">Join like-minded adventurers on shared journeys with professional guides and organized itineraries</p>
              <ul className="text-gray-500 text-sm space-y-2 mb-6 text-center">
                <li>• Small Group Expeditions</li>
                <li>• Social Travel Experience</li>
                <li>• Pre-planned Itineraries</li>
              </ul>
              <div className="flex items-center justify-between mt-auto">
                <div className="text-gray-800 font-bold">From $390</div>
                <button className="bg-green-500 text-white w-28 py-2.5 rounded-full hover:bg-green-600 transition-colors duration-300 text-sm font-semibold shadow-md">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  {/* Best Selling Packages Section */}
  <section id="packages" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Best Selling Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our most popular travel packages with transparent pricing and clear deliverables
          </p>
        </div>

        {/* Package Cards */}
        <div className="relative">
          {/* Stylish gradient fade edges */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>
          
          <div 
            ref={scrollContainerRef}
            className="flex space-x-6 overflow-x-hidden scroll-smooth transform transition-all duration-500 ease-out"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              filter: isHovered ? 'brightness(1.05) saturate(1.1)' : 'brightness(1)',
              transform: isHovered ? 'scale(1.002)' : 'scale(1)'
            }}
          >
            
            {/* Package 1 - Everest Base Camp */}
            <div className="flex-shrink-0 w-80 package-card group">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-2xl hover:border-blue-300 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] backdrop-blur-sm">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src="/images/news/everest-expedition.jpg"
                    alt="Everest Base Camp Trek"
                    width={320}
                    height={160}
                    className="w-full h-40 object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Header */}
                <div className="p-6 pb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Everest Base Camp Trek</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded">🔥 Bestseller</span>
                    <span className="text-sm text-gray-500">⭐ 4.9 (127 reviews)</span>
                  </div>
                </div>

                {/* Price Section */}
                <div className="px-6 py-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Price</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-green-600">$1590</span>
                      <span className="text-sm text-gray-500">per person</span>
                    </div>
                  </div>
                </div>

                {/* Deliverables Section */}
                <div className="p-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-4">What&apos;s Included</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">14-day guided trek with experienced Sherpa guides</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">All meals and tea house accommodation</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Permits, insurance, and safety equipment</span>
                    </div>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="px-6 pb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Duration</span>
                      <div className="font-medium text-gray-900">14 days</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Group Size</span>
                      <div className="font-medium text-gray-900">8-12 people</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Difficulty</span>
                      <div className="font-medium text-gray-900">Challenging</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Season</span>
                      <div className="font-medium text-gray-900">Mar-May, Sep-Nov</div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="p-6 pt-0">
                  <button className="w-full bg-green-500 text-white py-3 px-4 rounded-full font-semibold hover:bg-green-600 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg">
                    <span>⭐</span>
                    <span>Book this package</span>
                  </button>
                  <button className="w-full mt-3 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>💬</span>
                    <span>Chat with expert</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Package 2 - Mount Bromo */}
            <div className="flex-shrink-0 w-80 package-card group">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-2xl hover:border-blue-300 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] backdrop-blur-sm">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src="/images/news/pexels-tobiasbjorkli-2104152.jpg"
                    alt="Mount Bromo Sunrise Tour"
                    width={320}
                    height={160}
                    className="w-full h-40 object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-6 pb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Mount Bromo Sunrise Tour</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">⭐ Popular</span>
                    <span className="text-sm text-gray-500">⭐ 4.8 (203 reviews)</span>
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Price</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-green-600">$89</span>
                      <span className="text-sm text-gray-500">per person</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-4">What&apos;s Included</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">2-day sunrise tour with 4WD jeep transport</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Hotel accommodation and breakfast</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Professional photography guide and tips</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Duration</span>
                      <div className="font-medium text-gray-900">2 days</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Group Size</span>
                      <div className="font-medium text-gray-900">4-15 people</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Difficulty</span>
                      <div className="font-medium text-gray-900">Easy</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Season</span>
                      <div className="font-medium text-gray-900">Year-round</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button className="w-full bg-green-500 text-white py-3 px-4 rounded-full font-semibold hover:bg-green-600 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg">
                    <span>⭐</span>
                    <span>Book this package</span>
                  </button>
                  <button className="w-full mt-3 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>💬</span>
                    <span>Chat with expert</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Package 3 - Annapurna Circuit */}
            <div className="flex-shrink-0 w-80 package-card">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                {/* Image */}
                <div className="relative">
                  <Image
                    src="/images/news/climbing-tips.jpg"
                    alt="Annapurna Circuit Trek"
                    width={320}
                    height={160}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="p-6 pb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Annapurna Circuit Trek</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">🎯 Trending</span>
                    <span className="text-sm text-gray-500">⭐ 4.7 (89 reviews)</span>
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Price</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-green-600">$1290</span>
                      <span className="text-sm text-gray-500">per person</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-4">What&apos;s Included</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">12-day classic circuit with cultural immersion</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Full board meals and lodge accommodation</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Thorong La Pass crossing and permits</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Duration</span>
                      <div className="font-medium text-gray-900">12 days</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Group Size</span>
                      <div className="font-medium text-gray-900">6-10 people</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Difficulty</span>
                      <div className="font-medium text-gray-900">Moderate</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Season</span>
                      <div className="font-medium text-gray-900">Mar-May, Oct-Dec</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button className="w-full bg-green-500 text-white py-3 px-4 rounded-full font-semibold hover:bg-green-600 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg">
                    <span>⭐</span>
                    <span>Book this package</span>
                  </button>
                  <button className="w-full mt-3 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>💬</span>
                    <span>Chat with expert</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Duplicate first card for seamless loop */}
            <div className="flex-shrink-0 w-80 package-card">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                {/* Image */}
                <div className="relative"> 
                  <Image
                    src="/images/news/everest-expedition.jpg"
                    alt="Everest Base Camp Trek"
                    width={320}
                    height={160}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="p-6 pb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Everest Base Camp Trek</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded">🔥 Bestseller</span>
                    <span className="text-sm text-gray-500">⭐ 4.9 (127 reviews)</span>
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Price</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-green-600">$1590</span>
                      <span className="text-sm text-gray-500">per person</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-4">What&apos;s Included</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">14-day guided trek with experienced Sherpa guides</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">All meals and tea house accommodation</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-600">Permits, insurance, and safety equipment</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Duration</span>
                      <div className="font-medium text-gray-900">14 days</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Group Size</span>
                      <div className="font-medium text-gray-900">8-12 people</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Difficulty</span>
                      <div className="font-medium text-gray-900">Challenging</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Season</span>
                      <div className="font-medium text-gray-900">Mar-May, Sep-Nov</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button className="w-full bg-green-500 text-white py-3 px-4 rounded-full font-semibold hover:bg-green-600 transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg">
                    <span>⭐</span>
                    <span>Book this package</span>
                  </button>
                  <button className="w-full mt-3 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>💬</span>
                    <span>Chat with expert</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Auto-scroll Indicator */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">✨ Elegant auto-scrolling with organic motion • Premium hover effects • Native refresh rate</p>
        </div>
      </div>
    </section>

  {/* Latest News Section */}
  <section id="news" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Latest News</h2>
          <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 text-sm transition-colors">
            See All
            <span>→</span>
          </button>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* News Card 1 */}
          <article className="group cursor-pointer">
            <div className="flex flex-col gap-3">
              <div className="relative overflow-hidden rounded-lg">
                <Image 
                  src="/images/news/pexels-tobiasbjorkli-2104152.jpg" 
                  alt="Live Streaming Arena of Summoners Legends"
                  width={280}
                  height={160}
                  className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <div className="text-xs text-gray-500 font-medium">
                  March 15, 2025
                </div>
                <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  Live Streaming Arena of Summoners Legends
                </h3>
                <p className="text-gray-600 text-xs line-clamp-2">
                  Experience the thrill of competitive gaming with professional summoners and their legendary battles.
                </p>
              </div>
            </div>
          </article>

          {/* News Card 2 */}
          <article className="group cursor-pointer">
            <div className="flex flex-col gap-3">
              <div className="relative overflow-hidden rounded-lg">
                <Image 
                  src="/images/news/pexels-te-lensfix-380994-1371360.jpg" 
                  alt="Champions Trophy 2024 Esports Championship"
                  width={280}
                  height={160}
                  className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <div className="text-xs text-gray-500 font-medium">
                  March 12, 2025
                </div>
                <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  Champions Trophy 2024 Esports Championship
                </h3>
                <p className="text-gray-600 text-xs line-clamp-2">
                  Watch the most anticipated esports tournament of the year with top teams competing for glory.
                </p>
              </div>
            </div>
          </article>

          {/* News Card 3 */}
          <article className="group cursor-pointer">
            <div className="flex flex-col gap-3">
              <div className="relative overflow-hidden rounded-lg">
                <Image 
                  src="/images/news/pexels-quang-nguyen-vinh-222549-2132126.jpg" 
                  alt="Team GR Esports Champions TXL League"
                  width={280}
                  height={160}
                  className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <div className="text-xs text-gray-500 font-medium">
                  March 10, 2025
                </div>
                <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  Team GR Esports Champions TXL League
                </h3>
                <p className="text-gray-600 text-xs line-clamp-2">
                  Celebrating the victory of Team GR in the TXL League championship with outstanding performances.
                </p>
              </div>
            </div>
          </article>

          {/* News Card 4 */}
          <article className="group cursor-pointer">
            <div className="flex flex-col gap-3">
              <div className="relative overflow-hidden rounded-lg">
                <Image 
                  src="/images/news/pexels-andreimike-1271619.jpg" 
                  alt="World Players' Class Action Lawsuit Against FIFA"
                  width={280}
                  height={160}
                  className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <div className="text-xs text-gray-500 font-medium">
                  March 8, 2025
                </div>
                <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  World Players&apos; Class Action Lawsuit Against FIFA
                </h3>
                <p className="text-gray-600 text-xs line-clamp-2">
                  Professional players unite in a landmark legal case challenging FIFA regulations and player rights.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Additional News Items - Vertical List */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <article className="flex gap-4 group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                <Image 
                  src="/images/news/pexels-tobiasbjorkli-2104152.jpg" 
                  alt="Live Streaming Arena of Summoners Legends"
                  width={80}
                  height={60}
                  className="w-20 h-15 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  Live Streaming Arena of Summoners Legends
                </h4>
                <p className="text-gray-600 text-xs line-clamp-2 mb-1">
                  Experience the thrill of competitive gaming with professional summoners battling for glory in this epic tournament.
                </p>
                <p className="text-gray-600 text-xs">
                  From Esports • March 7, 2025
                </p>
              </div>
            </article>

            <article className="flex gap-4 group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                <Image 
                  src="/images/news/pexels-quang-nguyen-vinh-222549-2132126.jpg" 
                  alt="The Professional Player for Mont Blanc"
                  width={80}
                  height={60}
                  className="w-20 h-15 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  The Professional Player for Mont Blanc
                </h4>
                <p className="text-gray-600 text-xs line-clamp-2 mb-1">
                  Meet the elite mountaineer who conquered Europe&apos;s highest peak and shares insights on professional climbing techniques.
                </p>
                <p className="text-gray-600 text-xs">
                  From News • March 6, 2025
                </p>
              </div>
            </article>

            <article className="flex gap-4 group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                <Image 
                  src="/images/news/pexels-te-lensfix-380994-1371360.jpg" 
                  alt="Technology Soccer Legends Championship"
                  width={80}
                  height={60}
                  className="w-20 h-15 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  Technology Soccer Legends Championship
                </h4>
                <p className="text-gray-600 text-xs line-clamp-2 mb-1">
                  Discover how cutting-edge technology is revolutionizing the world of professional soccer and athletic performance.
                </p>
                <p className="text-gray-600 text-xs">
                  From Technology • March 5, 2025
                </p>
              </div>
            </article>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <article className="flex gap-4 group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                <Image 
                  src="/images/news/pexels-andreimike-1271619.jpg" 
                  alt="America International Boxing Championship"
                  width={80}
                  height={60}
                  className="w-20 h-15 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  America International Boxing Championship
                </h4>
                <p className="text-gray-600 text-xs line-clamp-2 mb-1">
                  Witness the most anticipated boxing matches featuring international champions competing for glory and prestigious titles.
                </p>
                <p className="text-gray-600 text-xs">
                  From Sports • March 4, 2025
                </p>
              </div>
            </article>

            <article className="flex gap-4 group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                <Image 
                  src="/images/news/pexels-freestockpro-2166553.jpg" 
                  alt="Leo Young Foundation to World Series"
                  width={80}
                  height={60}
                  className="w-20 h-15 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  Leo Young Foundation to World Series
                </h4>
                <p className="text-gray-600 text-xs line-clamp-2 mb-1">
                  Follow the inspiring journey of the Leo Young Foundation as they make their mark in the prestigious World Series competition.
                </p>
                <p className="text-gray-600 text-xs">
                  From World Series • March 3, 2025
                </p>
              </div>
            </article>

            <article className="flex gap-4 group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                <Image 
                  src="/images/news/pexels-pawan-yadav-1321878-2577274.jpg" 
                  alt="All Betting Championship Soccer Series"
                  width={80}
                  height={60}
                  className="w-20 h-15 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                  All Betting Championship Soccer Series
                </h4>
                <p className="text-gray-600 text-xs line-clamp-2 mb-1">
                  Explore the exciting world of championship soccer betting and learn about the strategies behind successful predictions.
                </p>
                <p className="text-gray-600 text-xs">
                  From Championship • March 2, 2025
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials Section */}
    <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from real travelers. Discover why thousands choose us for their adventures.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {[0, 1, 2, 3, 4].map((cardIndex) => {
            const isFlipped = flippedTestimonials.includes(cardIndex);
            // Front shows testimonials 0-4, Back shows testimonials 5-9 (different people)
            const currentTestimonial = isFlipped ? testimonials[cardIndex + 5] : testimonials[cardIndex];
            
            return (
              <div
                key={cardIndex}
                className="group relative h-64 cursor-pointer transform transition-all duration-700 hover:scale-105"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
                onClick={() => {
                  setFlippedTestimonials(prev => 
                    prev.includes(cardIndex) 
                      ? prev.filter(i => i !== cardIndex)
                      : [...prev, cardIndex]
                  );
                }}
              >
                {/* Card Front */}
                <div 
                  className={`absolute inset-0 w-full h-full rounded-xl shadow-lg border border-gray-200 bg-white p-6 flex flex-col justify-between transition-all duration-700 ${
                    isFlipped ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(0deg)',
                  }}
                >
                  <div>
                    <div className="text-4xl mb-4 text-center">{testimonials[cardIndex]?.image}</div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-4">
                      "{testimonials[cardIndex]?.text}"
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center mb-2">
                      {[...Array(testimonials[cardIndex]?.rating || 0)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-lg">⭐</span>
                      ))}
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-gray-900 text-sm">{testimonials[cardIndex]?.name}</p>
                      <p className="text-gray-500 text-xs">{testimonials[cardIndex]?.location}</p>
                    </div>
                  </div>
                </div>

                {/* Card Back */}
                <div 
                  className={`absolute inset-0 w-full h-full rounded-xl shadow-lg border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-100 p-6 flex flex-col justify-between transition-all duration-700 ${
                    isFlipped ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div>
                    <div className="text-4xl mb-4 text-center">{testimonials[cardIndex + 5]?.image}</div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-4 font-medium">
                      "{testimonials[cardIndex + 5]?.text}"
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center mb-2">
                      {[...Array(testimonials[cardIndex + 5]?.rating || 0)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-lg">⭐</span>
                      ))}
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-gray-900 text-sm">{testimonials[cardIndex + 5]?.name}</p>
                      <p className="text-gray-600 text-xs">{testimonials[cardIndex + 5]?.location}</p>
                    </div>
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-300 transition-all duration-300 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Auto-flip Indicator */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">✨ Cards auto-flip every 3 seconds • Click to flip manually • Hover for preview</p>
        </div>
      </div>
    </section>

    {/* Payment Methods & Partners Section */}
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Travel Partners */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Associated With</h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center">
              {/* IATA */}
              <div className="grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110">
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center">
                  <span className="text-green-600 font-bold text-xs">IATA</span>
                </div>
              </div>
              
              {/* ATTA */}
              <div className="grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110">
                <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center">
                  <span className="text-red-600 font-bold text-xs">ATTA</span>
                </div>
              </div>
              
              {/* NTB */}
              <div className="grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-xs">NTB</span>
                </div>
              </div>
              
              {/* Tourism Board */}
              <div className="grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110">
                <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
                  <span className="text-orange-600 font-bold text-xs">TOURISM</span>
                </div>
              </div>
              
              {/* KEEP */}
              <div className="grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110">
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center">
                  <span className="text-green-600 font-bold text-xs">KEEP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">We Accept</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
              {/* Visa */}
              <div className="bg-gray-50 rounded-xl p-4 w-20 h-14 flex items-center justify-center hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <div className="w-full h-full bg-blue-600 rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-xs">VISA</span>
                </div>
              </div>
              
              {/* Mastercard */}
              <div className="bg-gray-50 rounded-xl p-4 w-20 h-14 flex items-center justify-center hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <div className="w-full h-full rounded-md flex items-center justify-center relative overflow-hidden">
                  <div className="w-6 h-6 bg-red-500 rounded-full absolute left-1"></div>
                  <div className="w-6 h-6 bg-yellow-500 rounded-full absolute right-1"></div>
                </div>
              </div>
              
              {/* American Express */}
              <div className="bg-gray-50 rounded-xl p-4 w-20 h-14 flex items-center justify-center hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <div className="w-full h-full bg-blue-500 rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-xs">AMEX</span>
                </div>
              </div>
              
              {/* Discover */}
              <div className="bg-gray-50 rounded-xl p-4 w-20 h-14 flex items-center justify-center hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <div className="w-full h-full bg-orange-500 rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-xs">DISCOVER</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
    </div>
  );
}