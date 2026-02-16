"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const listings = [
  { id: 1, type: "Condo", name: "The Sail @ Marina Bay", price: "$1,850,000", beds: 2, baths: 2, sqft: 1076, location: "Marina Bay", gradient: "from-blue-600 to-cyan-500" },
  { id: 2, type: "HDB", name: "5-Room Premium @ Tampines", price: "$580,000", beds: 5, baths: 2, sqft: 1184, location: "Tampines", gradient: "from-emerald-600 to-teal-500" },
  { id: 3, type: "Landed", name: "Semi-Detached @ Bukit Timah", price: "$4,500,000", beds: 5, baths: 4, sqft: 3200, location: "Bukit Timah", gradient: "from-amber-600 to-orange-500" },
  { id: 4, type: "Condo", name: "Parc Riviera @ West Coast", price: "$1,200,000", beds: 3, baths: 2, sqft: 1098, location: "West Coast", gradient: "from-purple-600 to-pink-500" },
  { id: 5, type: "Commercial", name: "Shop Unit @ Bugis Junction", price: "$2,800,000", beds: 0, baths: 1, sqft: 860, location: "Bugis", gradient: "from-rose-600 to-red-500" },
  { id: 6, type: "HDB", name: "4-Room BTO @ Clementi", price: "$450,000", beds: 4, baths: 2, sqft: 968, location: "Clementi", gradient: "from-indigo-600 to-blue-500" },
];

const filters = ["All", "HDB", "Condo", "Landed", "Commercial"];

export default function FeaturedListings() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? listings : listings.filter((l) => l.type === filter);

  return (
    <section id="listings" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">Curated Selection</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Featured Listings</h2>
        </motion.div>

        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${filter === f ? "bg-gold-500 text-navy-950" : "bg-navy-800 text-gray-400 hover:text-white border border-navy-700"}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((listing, i) => (
            <motion.div key={listing.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-navy-800/60 rounded-2xl overflow-hidden border border-navy-700/50 hover:border-gold-500/30 transition-all group">
              <div className={`h-48 bg-gradient-to-br ${listing.gradient} relative flex items-center justify-center`}>
                <span className="text-5xl opacity-30">🏠</span>
                <span className="absolute top-3 left-3 bg-navy-950/80 text-gold-400 text-xs px-3 py-1 rounded-full font-medium">{listing.type}</span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg mb-1 group-hover:text-gold-400 transition-colors">{listing.name}</h3>
                <p className="text-gold-400 text-xl font-bold mb-3">{listing.price}</p>
                <div className="flex gap-4 text-sm text-gray-400">
                  {listing.beds > 0 && <span>🛏 {listing.beds} Beds</span>}
                  <span>🚿 {listing.baths} Bath</span>
                  <span>📐 {listing.sqft} sqft</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">📍 {listing.location}</p>
                <button className="mt-4 w-full py-2 border border-gold-500/30 text-gold-400 rounded-lg text-sm hover:bg-gold-500/10 transition-all">
                  View Details →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
