'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function CompanyPage() {
  const [activeTab, setActiveTab] = useState('about');

  const teamMembers = [
    {
      name: "Pemba Sherpa",
      position: "Founder & Managing Director",
      experience: "25+ years",
      specialization: "Everest Expeditions, High Altitude Climbing",
      image: "/images/news/pexels-andreimike-1271619.jpg",
      bio: "Pemba has summited Everest 12 times and led over 500 successful expeditions."
    },
    {
      name: "Ang Dawa Sherpa",
      position: "Chief Guide & Operations Manager",
      experience: "20+ years",
      specialization: "Annapurna Region, Technical Climbing",
      image: "/images/news/climbing-tips.jpg",
      bio: "Expert in high-altitude rescue operations and technical mountaineering."
    },
    {
      name: "Maya Gurung",
      position: "Cultural Tours Director",
      experience: "15+ years",
      specialization: "Heritage Sites, Cultural Immersion",
      image: "/images/news/safety-guidelines.jpg",
      bio: "Specialized in UNESCO World Heritage sites and traditional cultural experiences."
    },
    {
      name: "Tenzing Norbu",
      position: "Trekking Operations Head",
      experience: "18+ years",
      specialization: "Long-distance Treks, Group Management",
      image: "/images/news/weather-forecast.jpg",
      bio: "Led over 800 successful treks across the Himalayas with zero incidents."
    }
  ];

  const achievements = [
    { year: "2009", milestone: "Company Founded in Kathmandu" },
    { year: "2012", milestone: "First Everest Base Camp Helicopter Rescue" },
    { year: "2015", milestone: "Earthquake Relief Operations - 200+ Tourists Evacuated" },
    { year: "2018", milestone: "Awarded 'Best Adventure Tour Operator' by Nepal Tourism Board" },
    { year: "2020", milestone: "COVID-Safe Travel Protocols Certified" },
    { year: "2022", milestone: "Carbon Neutral Operations Achieved" },
    { year: "2024", milestone: "10,000+ Successful Expeditions Completed" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <main className="relative h-screen overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/news/pexels-quang-nguyen-vinh-222549-2132126.jpg')"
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
            <Link href="/climbing" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Climbing</Link>
            <Link href="/tibet" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Tibet</Link>
            <Link href="/bhutan" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Bhutan</Link>
            <Link href="/company" className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium">Company</Link>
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
              About <span className="text-blue-400">Our Company</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90">
              15+ years of expertise in Himalayan adventures and cultural journeys
            </p>
            
            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6 mt-12">
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
                <div className="text-3xl font-bold mb-2">10,000+</div>
                <p className="text-sm opacity-90">Successful Expeditions</p>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
                <div className="text-3xl font-bold mb-2">15+</div>
                <p className="text-sm opacity-90">Years Experience</p>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
                <div className="text-3xl font-bold mb-2">50+</div>
                <p className="text-sm opacity-90">Expert Guides</p>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
                <div className="text-3xl font-bold mb-2">99.9%</div>
                <p className="text-sm opacity-90">Safety Record</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Navigation Tabs */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex overflow-x-auto">
            {[
              { id: 'about', label: 'About Us' },
              { id: 'team', label: 'Our Team' },
              { id: 'services', label: 'Services' },
              { id: 'certifications', label: 'Certifications' },
              { id: 'facilities', label: 'Facilities' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          
          {/* About Us Tab */}
          {activeTab === 'about' && (
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Bromo Adventure Travel</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Leading the way in responsible adventure tourism since 2009
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h3>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Founded in 2009 by Pemba Sherpa, Bromo Adventure Travel began as a small family business with a simple mission: to share the incredible beauty and culture of the Himalayas with travelers from around the world while ensuring the highest standards of safety and environmental responsibility.
                    </p>
                    <p>
                      What started with just three guides and a dream has grown into Nepal's most trusted adventure travel company, having successfully guided over 10,000 expeditions without a single major incident. Our commitment to excellence, safety, and sustainable tourism has earned us recognition from the Nepal Tourism Board and international adventure travel associations.
                    </p>
                    <p>
                      Today, we operate with a team of 50+ certified guides, state-of-the-art equipment, and comprehensive safety protocols that set the industry standard. Every expedition we lead is a testament to our founder's vision of creating life-changing experiences while preserving the pristine environment that makes them possible.
                    </p>
                  </div>
                </div>
                <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/news/everest-expedition.jpg"
                    alt="Company founder on expedition"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Mission, Vision, Values */}
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                  <p className="text-gray-600">
                    To provide world-class adventure experiences that connect people with nature, culture, and themselves while contributing positively to local communities and environmental conservation.
                  </p>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                  <div className="text-4xl mb-4">👁️</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
                  <p className="text-gray-600">
                    To be the world's most trusted and respected adventure travel company, setting the standard for safety, sustainability, and authentic cultural exchange in mountain tourism.
                  </p>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                  <div className="text-4xl mb-4">💝</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Values</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Safety above all else</li>
                    <li>• Environmental stewardship</li>
                    <li>• Cultural respect and authenticity</li>
                    <li>• Community empowerment</li>
                    <li>• Excellence in service</li>
                  </ul>
                </div>
              </div>

              {/* Animated Timeline */}
              <div className="bg-gradient-to-br from-blue-50 via-green-50 to-cyan-50 rounded-2xl shadow-xl border border-gray-200 p-8 relative overflow-hidden">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-200/30 to-blue-200/30 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-200/30 to-green-200/30 rounded-full translate-y-12 -translate-x-12"></div>
                
                <div className="relative z-10">
                  <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-4 text-center">
                    Our Journey
                  </h3>
                  <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                    From humble beginnings to industry leadership - discover the milestones that shaped our adventure
                  </p>
                  
                  <div className="relative">
                    {/* Central timeline line */}
                    <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-green-400 via-blue-400 to-cyan-400 rounded-full shadow-lg"></div>
                    
                    <div className="space-y-8">
                      {achievements.map((item, index) => (
                        <div 
                          key={index} 
                          className="group relative flex items-center gap-8 hover:scale-105 transition-all duration-500 ease-out"
                          style={{
                            animationDelay: `${index * 0.2}s`
                          }}
                        >
                          {/* Timeline dot */}
                          <div className="relative z-10 flex items-center justify-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full shadow-lg flex items-center justify-center transform group-hover:rotate-180 transition-transform duration-700 ease-in-out">
                              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                                <div className="w-2 h-2 bg-gradient-to-br from-green-500 to-blue-600 rounded-full"></div>
                              </div>
                            </div>
                            {/* Ripple effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-blue-500/20 rounded-full animate-ping group-hover:animate-pulse"></div>
                          </div>
                          
                          {/* Content card */}
                          <div className="flex-1 bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/50 group-hover:shadow-2xl group-hover:bg-white/95 transition-all duration-500">
                            <div className="flex items-center justify-between mb-3">
                              <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                                {item.year}
                              </div>
                              {/* Achievement icon */}
                              <div className="text-2xl opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300">
                                {index === 0 && "🏢"}
                                {index === 1 && "🚁"}
                                {index === 2 && "🤝"}
                                {index === 3 && "🏆"}
                                {index === 4 && "🛡️"}
                                {index === 5 && "🌱"}
                                {index === 6 && "🎯"}
                              </div>
                            </div>
                            <p className="text-gray-700 font-medium leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                              {item.milestone}
                            </p>
                            
                            {/* Progress indicator */}
                            <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transform origin-left transition-all duration-1000 ease-out group-hover:scale-x-100"
                                style={{
                                  transform: `scaleX(${(index + 1) / achievements.length})`,
                                  animationDelay: `${index * 0.3}s`
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Bottom completion indicator */}
                    <div className="mt-8 text-center">
                      <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-full shadow-lg">
                        <span className="text-xl">🚀</span>
                        <span className="font-semibold">Continuing Our Journey</span>
                        <span className="text-xl">✨</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Add custom styles for animations */}
              <style jsx>{`
                @keyframes fadeInUp {
                  from {
                    opacity: 0;
                    transform: translateY(30px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
                
                .group {
                  animation: fadeInUp 0.8s ease-out forwards;
                  opacity: 0;
                }
                
                .group:nth-child(1) { animation-delay: 0.1s; }
                .group:nth-child(2) { animation-delay: 0.2s; }
                .group:nth-child(3) { animation-delay: 0.3s; }
                .group:nth-child(4) { animation-delay: 0.4s; }
                .group:nth-child(5) { animation-delay: 0.5s; }
                .group:nth-child(6) { animation-delay: 0.6s; }
                .group:nth-child(7) { animation-delay: 0.7s; }
              `}</style>
            </div>
          )}

          {/* Team Tab */}
          {activeTab === 'team' && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Expert Team</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Our guides are more than just experts - they&apos;re your partners in adventure
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {teamMembers.map((member, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="relative h-64">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                      <p className="text-green-600 font-medium mb-2">{member.position}</p>
                      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          {member.experience}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{member.specialization}</p>
                      <p className="text-sm text-gray-700">{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Team Stats */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Team Excellence</h3>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
                    <p className="text-gray-600">Certified Guides</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">200+</div>
                    <p className="text-gray-600">Everest Summits</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">15</div>
                    <p className="text-gray-600">Languages Spoken</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
                    <p className="text-gray-600">First Aid Certified</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services Tab */}
          {activeTab === 'services' && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Comprehensive adventure travel solutions tailored to your needs
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: "🏔️",
                    title: "Trekking Expeditions",
                    description: "From easy day hikes to challenging high-altitude treks",
                    features: ["Expert guides", "All equipment provided", "Permits included", "Emergency support"]
                  },
                  {
                    icon: "🧗",
                    title: "Climbing Adventures",
                    description: "Technical climbing and mountaineering expeditions",
                    features: ["Certified instructors", "Safety equipment", "Training included", "Route planning"]
                  },
                  {
                    icon: "🏛️",
                    title: "Cultural Tours",
                    description: "Immersive experiences in local culture and heritage",
                    features: ["Local guides", "Traditional experiences", "Heritage sites", "Cultural workshops"]
                  },
                  {
                    icon: "🚁",
                    title: "Helicopter Services",
                    description: "Scenic flights and emergency evacuation",
                    features: ["Experienced pilots", "Modern aircraft", "Scenic routes", "Emergency rescue"]
                  },
                  {
                    icon: "🎒",
                    title: "Custom Expeditions",
                    description: "Tailor-made adventures for your specific needs",
                    features: ["Personal planning", "Flexible itineraries", "Group discounts", "Special interests"]
                  },
                  {
                    icon: "📋",
                    title: "Logistics Support",
                    description: "Complete trip planning and support services",
                    features: ["Permit processing", "Equipment rental", "Transportation", "Accommodation"]
                  }
                ].map((service, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-1">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="text-sm text-gray-500 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications Tab */}
          {activeTab === 'certifications' && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Certifications & Accreditations</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Our commitment to excellence is recognized by leading industry organizations
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    title: "Nepal Tourism Board",
                    status: "Licensed Tour Operator",
                    number: "License #1234/2009",
                    description: "Officially registered and licensed by the Government of Nepal"
                  },
                  {
                    title: "TAAN Membership",
                    status: "Active Member",
                    number: "Member #456",
                    description: "Trekking Agencies Association of Nepal certified member"
                  },
                  {
                    title: "NMA Certified",
                    status: "Mountaineering License",
                    number: "Permit #789",
                    description: "Nepal Mountaineering Association certified for all peaks"
                  },
                  {
                    title: "ISO 9001:2015",
                    status: "Quality Management",
                    number: "Certificate #QM2021",
                    description: "International standard for quality management systems"
                  },
                  {
                    title: "Adventure Travel Trade Association",
                    status: "Member Organization",
                    number: "ATTA #2020",
                    description: "Global network of adventure travel professionals"
                  },
                  {
                    title: "Carbon Neutral Certified",
                    status: "Environmental Standard",
                    number: "Green #2022",
                    description: "Certified carbon-neutral operations and offset programs"
                  }
                ].map((cert, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-bold">✓</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800">{cert.title}</h3>
                        <p className="text-sm text-green-600">{cert.status}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{cert.number}</p>
                    <p className="text-sm text-gray-600">{cert.description}</p>
                  </div>
                ))}
              </div>

              {/* Safety Standards */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-red-800 mb-6 text-center">Safety Standards</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl mb-2">🚑</div>
                    <h4 className="font-bold text-red-700 mb-2">Emergency Response</h4>
                    <p className="text-sm text-red-600">24/7 emergency evacuation and medical support</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">🛡️</div>
                    <h4 className="font-bold text-red-700 mb-2">Insurance Coverage</h4>
                    <p className="text-sm text-red-600">Comprehensive insurance for all clients and staff</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-2">📡</div>
                    <h4 className="font-bold text-red-700 mb-2">Communication</h4>
                    <p className="text-sm text-red-600">Satellite communication on all expeditions</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Facilities Tab */}
          {activeTab === 'facilities' && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Facilities</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  State-of-the-art facilities and equipment for your safety and comfort
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Head Office */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Head Office - Kathmandu</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🏢</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Office Space</h4>
                        <p className="text-gray-600">3-story building with modern amenities</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🎒</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Equipment Store</h4>
                        <p className="text-gray-600">Comprehensive gear rental and storage facility</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">💻</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Briefing Rooms</h4>
                        <p className="text-gray-600">Audio-visual equipped rooms for pre-trip briefings</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">☕</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Client Lounge</h4>
                        <p className="text-gray-600">Comfortable waiting area with refreshments</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Equipment & Technology */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Equipment & Technology</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">⛰️</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Climbing Equipment</h4>
                        <p className="text-gray-600">Latest mountaineering gear from top brands</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📡</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Communication</h4>
                        <p className="text-gray-600">Satellite phones and GPS tracking devices</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🚑</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Medical Equipment</h4>
                        <p className="text-gray-600">Hyperbaric chambers and first aid supplies</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🌦️</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">Weather Monitoring</h4>
                        <p className="text-gray-600">Real-time weather tracking and forecasting</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Equipment Inventory */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Equipment Inventory</h3>
                <div className="grid md:grid-cols-4 gap-6">
                  {[
                    { item: "Tents", quantity: "200+", type: "4-season expedition tents" },
                    { item: "Sleeping Bags", quantity: "150+", type: "Down-filled, -20°C rated" },
                    { item: "Ropes", quantity: "500m+", type: "Dynamic climbing ropes" },
                    { item: "Harnesses", quantity: "100+", type: "Climbing and safety harnesses" },
                    { item: "Helmets", quantity: "80+", type: "CE certified climbing helmets" },
                    { item: "Crampons", quantity: "60+", type: "Technical mountaineering crampons" },
                    { item: "Ice Axes", quantity: "70+", type: "Various lengths and styles" },
                    { item: "Stoves", quantity: "50+", type: "High-altitude cooking stoves" }
                  ].map((equipment, index) => (
                    <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 mb-1">{equipment.quantity}</div>
                      <div className="font-semibold text-gray-800 mb-1">{equipment.item}</div>
                      <div className="text-xs text-gray-600">{equipment.type}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Office Locations */}
              <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Office Locations</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-2">Kathmandu (Head Office)</h4>
                    <p className="text-sm text-gray-600">Thamel, Near Kathmandu Guest House</p>
                    <p className="text-xs text-gray-500">Full service center</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-2">Lukla (Everest Region)</h4>
                    <p className="text-sm text-gray-600">Airport Road, Lukla</p>
                    <p className="text-xs text-gray-500">Equipment storage & logistics</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-gray-800 mb-2">Pokhara (Annapurna Region)</h4>
                    <p className="text-sm text-gray-600">Lakeside, Pokhara</p>
                    <p className="text-xs text-gray-500">Regional operations center</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}