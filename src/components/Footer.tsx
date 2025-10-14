import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative text-white overflow-hidden">
      {/* Hero-style gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-pink-400 to-blue-500"></div>
      {/* Subtle overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/globe.svg" alt="Travel App" width={32} height={32} className="text-blue-500" />
              <span className="text-white text-2xl font-bold">Travel App</span>
            </div>
            <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-md">
              Experience the world&apos;s most breathtaking destinations with expert guides, 
              premium accommodations, and unforgettable adventures.
            </p>
            
            {/* Newsletter Signup */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h4 className="text-white font-semibold mb-3">Stay Updated</h4>
              <p className="text-white/80 text-sm mb-4">Get the latest travel deals and destination guides</p>
              <form className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-white/20 text-white rounded-lg px-4 py-3 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 border border-white/30"
                />
                <button
                  type="submit"
                  className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-white/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Explore</h4>
              <ul className="space-y-3">
                <li><Link href="/" className="text-white/80 hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/#services" className="text-white/80 hover:text-white transition-colors">Our Services</Link></li>
                <li><Link href="/#packages" className="text-white/80 hover:text-white transition-colors">Travel Packages</Link></li>
                <li><Link href="/#news" className="text-white/80 hover:text-white transition-colors">Latest News</Link></li>
                <li><Link href="/contact" className="text-white/80 hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="text-white font-semibold mb-4">Destinations</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/80 hover:text-white transition-colors">Mount Everest</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors">Mount Bromo</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors">Annapurna Circuit</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors">Tibet Tours</a></li>
                <li><a href="#" className="text-white/80 hover:text-white transition-colors">Bhutan Treks</a></li>
              </ul>
            </div>

            {/* Contact & Support */}
            <div>
              <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
              <ul className="space-y-3">
                <li>
                  <span className="text-white/70">Email:</span>
                  <a href="mailto:info@travelapp.com" className="text-white/90 hover:text-white transition-colors block">info@travelapp.com</a>
                </li>
                <li>
                  <span className="text-white/70">Phone:</span>
                  <a href="tel:+977-1-123-4567" className="text-white/90 hover:text-white transition-colors block">+977-1-123-4567</a>
                </li>
                <li>
                  <span className="text-white/70">Address:</span>
                  <span className="text-white/90 block">Kathmandu, Nepal</span>
                </li>
              </ul>

              {/* Social Media */}
              <div className="mt-6">
                <h5 className="text-white font-medium mb-3">Follow Us</h5>
                <div className="flex gap-3">
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-colors border border-white/30">
                    <span className="text-sm">📘</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-colors border border-white/30">
                    <span className="text-sm">📷</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-colors border border-white/30">
                    <span className="text-sm">🐦</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/80 text-sm">
              © {year} Travel App. All rights reserved. | Crafted with ❤️ for adventurers
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-white/70 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}