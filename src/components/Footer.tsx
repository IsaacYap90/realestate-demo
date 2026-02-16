export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-3">
              <span className="text-gold-400">Elite</span> Properties
              <span className="text-xs text-gold-500 ml-1">精英地产</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your trusted property partner in Singapore. AI-powered solutions for smarter property decisions.
            </p>
          </div>
          <div>
            <h4 className="text-gold-400 font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <a href="#listings" className="block hover:text-gold-400">Featured Listings</a>
              <a href="#calculator" className="block hover:text-gold-400">Mortgage Calculator</a>
              <a href="#services" className="block hover:text-gold-400">Our Services</a>
              <a href="#contact" className="block hover:text-gold-400">Book Consultation</a>
            </div>
          </div>
          <div>
            <h4 className="text-gold-400 font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📞 +65 9123 4567</p>
              <p>✉️ alex@eliteproperties.sg</p>
              <p>📍 1 Raffles Place, #20-01</p>
              <p>Singapore 048616</p>
            </div>
          </div>
          <div>
            <h4 className="text-gold-400 font-semibold mb-3">Credentials</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>CEA Reg. No: R012345A</p>
              <p>Agency: PropNex Realty Pte Ltd</p>
              <p>License No: L3008022J</p>
            </div>
          </div>
        </div>
        <div className="border-t border-navy-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">© 2024 Elite Properties SG. All rights reserved.</p>
          <a href="https://ionicx.ai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-navy-800/60 rounded-full border border-navy-700/50 hover:border-gold-500/30 transition-all">
            <span className="text-xs text-gray-400">Powered by</span>
            <span className="text-sm font-semibold text-gold-400">IonicX AI</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
