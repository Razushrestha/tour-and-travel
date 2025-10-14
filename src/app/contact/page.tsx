'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'general',
    subject: '',
    message: '',
    preferredContact: 'email',
    travelDate: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will get back to you within 24 hours.');
  };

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
            <Link href="/company" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Company</Link>
            <Link href="/contact" className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium">Contact</Link>
          </nav>
          
          <button className="bg-green-500 text-white w-32 py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors text-sm shadow-lg">
            Book Now
            <span className="bg-white text-green-500 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">→</span>
          </button>
        </header>

        <div className="relative z-10 px-4 lg:px-6 h-[calc(100vh-120px)] flex items-center">
          <div className="max-w-7xl mx-auto w-full text-center text-white">
            <h1 className="text-5xl lg:text-7xl font-light mb-8 leading-tight">
              <span className="text-cyan-300">Contact</span> Us
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90">
              Let&apos;s plan your next adventure together
            </p>
            
            {/* Quick Contact Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
                <div className="text-3xl mb-4">📧</div>
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <p className="text-sm opacity-90">info@bromotravel.com</p>
                <p className="text-xs opacity-75 mt-1">Response within 24 hours</p>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
                <div className="text-3xl mb-4">📞</div>
                <h3 className="text-xl font-semibold mb-2">Phone</h3>
                <p className="text-sm opacity-90">+977 1-4411234</p>
                <p className="text-xs opacity-75 mt-1">Available 9 AM - 6 PM NPT</p>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
                <div className="text-3xl mb-4">🏢</div>
                <h3 className="text-xl font-semibold mb-2">Office</h3>
                <p className="text-sm opacity-90">Thamel, Kathmandu, Nepal</p>
                <p className="text-xs opacity-75 mt-1">Walk-ins welcome</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Main Contact Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Inquiry Type</label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="trekking">Trekking Packages</option>
                      <option value="tour">Tour Packages</option>
                      <option value="climbing">Climbing Expeditions</option>
                      <option value="custom">Custom Trip Planning</option>
                      <option value="group">Group Bookings</option>
                      <option value="emergency">Emergency Contact</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Travel Date</label>
                    <input
                      type="date"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Contact Method</label>
                    <select
                      name="preferredContact"
                      value={formData.preferredContact}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="email">Email</option>
                      <option value="phone">Phone Call</option>
                      <option value="whatsapp">WhatsApp</option>
                      <option value="any">Any Method</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Brief subject of your inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    placeholder="Please provide details about your trip requirements, group size, experience level, and any specific questions..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information & Details */}
            <div className="space-y-8">
              
              {/* Company Information */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Get in Touch</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <span className="text-2xl">🏢</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Head Office</h3>
                      <p className="text-gray-600">Thamel, Kathmandu 44600, Nepal</p>
                      <p className="text-sm text-gray-500">Near Kathmandu Guest House</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <span className="text-2xl">📞</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Phone Numbers</h3>
                      <p className="text-gray-600">Office: +977 1-4411234</p>
                      <p className="text-gray-600">Mobile: +977 9841234567</p>
                      <p className="text-gray-600">WhatsApp: +977 9841234567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <span className="text-2xl">📧</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Email Contacts</h3>
                      <p className="text-gray-600">General: info@bromotravel.com</p>
                      <p className="text-gray-600">Bookings: booking@bromotravel.com</p>
                      <p className="text-gray-600">Emergency: emergency@bromotravel.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <span className="text-2xl">🕒</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Business Hours</h3>
                      <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-gray-600">Saturday: 9:00 AM - 4:00 PM</p>
                      <p className="text-gray-600">Sunday: 10:00 AM - 3:00 PM</p>
                      <p className="text-sm text-gray-500 mt-1">Nepal Time (NPT)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                  🚨 Emergency Contact
                </h3>
                <p className="text-red-700 mb-2">24/7 Emergency Hotline: <strong>+977 9841000000</strong></p>
                <p className="text-sm text-red-600">For urgent assistance during treks, tours, or climbing expeditions</p>
              </div>

              {/* FAQ Section */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h3>
                
                <div className="space-y-4">
                  <div className="border-b border-gray-200 pb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">How far in advance should I book?</h4>
                    <p className="text-gray-600 text-sm">We recommend booking at least 2-3 months in advance for peak seasons (March-May, September-November) and major expeditions.</p>
                  </div>
                  
                  <div className="border-b border-gray-200 pb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Do you provide equipment?</h4>
                    <p className="text-gray-600 text-sm">Yes, we provide all necessary trekking and climbing equipment. Personal items like sleeping bags and clothing can be rented separately.</p>
                  </div>
                  
                  <div className="border-b border-gray-200 pb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">What about travel insurance?</h4>
                    <p className="text-gray-600 text-sm">Travel insurance with helicopter evacuation coverage is mandatory for all high-altitude activities. We can help you find suitable coverage.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Can trips be customized?</h4>
                    <p className="text-gray-600 text-sm">Absolutely! We specialize in creating custom itineraries based on your preferences, fitness level, and time constraints.</p>
                  </div>
                </div>
              </div>

              {/* Social Media & Additional */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Follow Us</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="text-xl">📘</span>
                    <span className="text-sm font-medium">Facebook</span>
                  </button>
                  <button className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="text-xl">📷</span>
                    <span className="text-sm font-medium">Instagram</span>
                  </button>
                  <button className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="text-xl">🐦</span>
                    <span className="text-sm font-medium">Twitter</span>
                  </button>
                  <button className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="text-xl">💬</span>
                    <span className="text-sm font-medium">WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}