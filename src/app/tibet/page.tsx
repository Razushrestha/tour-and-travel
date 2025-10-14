import Link from 'next/link';

export default function Tibet() {
  return (
    <main className="relative h-screen overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-500 to-blue-600">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center"></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-700/40 via-indigo-600/30 to-blue-700/40"></div>
      
      <header className="relative z-20 flex items-center justify-between p-4 lg:p-6">
        <div className="text-white font-bold text-xl lg:text-2xl italic">Bromo</div>
        
        <nav className="hidden md:flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
          <Link href="/" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Home</Link>
          <Link href="/trekking" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Trekking</Link>
          <Link href="/tour" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Tour</Link>
          <Link href="/climbing" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Climbing</Link>
          <Link href="/tibet" className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium">Tibet</Link>
          <Link href="/bhutan" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Bhutan</Link>
          <Link href="/company" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Company</Link>
          <Link href="/contact" className="text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-white/10">Contact</Link>
        </nav>
        
        <button className="bg-white text-gray-800 px-4 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors text-sm">
          Book Now
          <span className="bg-gray-800 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">→</span>
        </button>
      </header>

      <div className="relative z-10 px-4 lg:px-6 h-[calc(100vh-120px)] flex items-center">
        <div className="max-w-7xl mx-auto w-full text-center text-white">
          <h1 className="text-5xl lg:text-7xl font-light mb-8 leading-tight">
            <span className="text-yellow-400">Tibet</span><br />
            Spiritual Journey
          </h1>
          <p className="text-xl lg:text-2xl mb-8 opacity-90">
            Discover the roof of the world and ancient Buddhist culture
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Lhasa Cultural Tour</h3>
              <p className="text-sm opacity-90">Visit Potala Palace and ancient monasteries</p>
            </div>
            <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Mount Kailash Trek</h3>
              <p className="text-sm opacity-90">Sacred pilgrimage around holy mountain</p>
            </div>
            <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">Everest Base Camp Tibet</h3>
              <p className="text-sm opacity-90">North side approach to Everest</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}