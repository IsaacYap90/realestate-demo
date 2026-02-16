"use client";
import { motion } from "framer-motion";

const areas = [
  { name: "Orchard", lifestyle: 9.2, mrt: "Orchard, Somerset, Dhoby Ghaut", schools: "ISS, SJI, ACS", avgPsf: "$2,800", gradient: "from-amber-600 to-yellow-500", desc: "Singapore's premier shopping belt with luxury residences" },
  { name: "Marina Bay", lifestyle: 9.5, mrt: "Marina Bay, Bayfront, Downtown", schools: "Stamford American, GESS", avgPsf: "$3,200", gradient: "from-blue-600 to-cyan-500", desc: "Iconic waterfront living in the heart of the CBD" },
  { name: "Tampines", lifestyle: 8.0, mrt: "Tampines, Tampines West, Tampines East", schools: "UWCSEA East, St. Hilda's", avgPsf: "$1,200", gradient: "from-emerald-600 to-green-500", desc: "Mature estate with excellent amenities and connectivity" },
  { name: "Jurong", lifestyle: 7.5, mrt: "Jurong East, Lakeside, Chinese Garden", schools: "NUS High, Jurong JC", avgPsf: "$1,100", gradient: "from-purple-600 to-pink-500", desc: "Singapore's second CBD with rapid development" },
];

export default function NeighbourhoodGuide() {
  return (
    <section id="areas" className="py-20 px-4 bg-navy-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">Explore Singapore</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Neighbourhood Guide</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {areas.map((a, i) => (
            <motion.div key={a.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-navy-800/60 rounded-2xl overflow-hidden border border-navy-700/50 hover:border-gold-500/30 transition-all">
              <div className={`h-32 bg-gradient-to-br ${a.gradient} flex items-center justify-center relative`}>
                <h3 className="text-3xl font-bold text-white">{a.name}</h3>
                <div className="absolute top-3 right-3 bg-navy-950/80 px-3 py-1 rounded-full">
                  <span className="text-gold-400 text-sm font-semibold">⭐ {a.lifestyle}/10</span>
                </div>
              </div>
              <div className="p-5 space-y-3">
                <p className="text-gray-400 text-sm">{a.desc}</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-3 bg-navy-700/50 rounded-lg">
                    <p className="text-gray-500 text-xs">🚇 MRT Access</p>
                    <p className="text-gray-300">{a.mrt}</p>
                  </div>
                  <div className="p-3 bg-navy-700/50 rounded-lg">
                    <p className="text-gray-500 text-xs">🎓 Nearby Schools</p>
                    <p className="text-gray-300">{a.schools}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <div>
                    <p className="text-xs text-gray-500">Avg. Price/sqft</p>
                    <p className="text-gold-400 font-bold text-lg">{a.avgPsf}</p>
                  </div>
                  <button className="px-4 py-2 border border-gold-500/30 text-gold-400 rounded-lg text-sm hover:bg-gold-500/10 transition-all">
                    Explore →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
