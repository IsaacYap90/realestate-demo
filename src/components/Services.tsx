"use client";
import { motion } from "framer-motion";

const services = [
  { icon: "🏠", title: "Buy Property", desc: "Find your dream home with AI-powered matching and expert guidance through every step." },
  { icon: "💰", title: "Sell Property", desc: "Maximize your property value with strategic marketing and our extensive buyer network." },
  { icon: "🔑", title: "Rent Property", desc: "Quality tenants, fair prices. Full rental management from listing to lease signing." },
  { icon: "📊", title: "Investment Advisory", desc: "Data-driven investment strategies for optimal ROI in Singapore's property market." },
  { icon: "📋", title: "Property Valuation", desc: "Accurate, complimentary property valuations backed by market data and AI analytics." },
  { icon: "🏗️", title: "New Launch Projects", desc: "Early access to developer launches with exclusive pricing and priority unit selection." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Services</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 bg-navy-800/60 rounded-2xl border border-navy-700/50 hover:border-gold-500/30 transition-all group hover:-translate-y-1">
              <span className="text-4xl mb-4 block">{s.icon}</span>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-gold-400 transition-colors">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
