"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(36,53,117,0.3),transparent_50%)]" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 border border-gold-500/20 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 border border-gold-500/10 rounded-full" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-gold-400 text-sm tracking-[0.3em] uppercase mb-4">精英地产 · Elite Properties SG</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Your Trusted <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
              Property Partner
            </span>
            <br />in Singapore
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            AI-powered property matching, expert market insights, and personalized service — 
            delivering exceptional results for over 15 years.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#quiz" className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-gold-500/25 transition-all hover:scale-105">
            Find Your Home
          </a>
          <a href="#contact" className="px-8 py-4 border border-gold-500/50 text-gold-400 font-semibold rounded-lg hover:bg-gold-500/10 transition-all hover:scale-105">
            Free Valuation
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[["200+", "Transactions"], ["$500M+", "Volume"], ["15 Yrs", "Experience"]].map(([num, label]) => (
            <div key={label}>
              <p className="text-2xl md:text-3xl font-bold text-gold-400">{num}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
