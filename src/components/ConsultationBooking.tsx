"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ConsultationBooking() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">Get Started</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Book a Free Consultation</h2>
          <p className="text-gray-400 text-center mb-10">Let&apos;s discuss your property goals. No obligation, no pressure.</p>
        </motion.div>

        {!submitted ? (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="bg-navy-800/60 p-8 rounded-2xl border border-navy-700/50 space-y-4"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <input required placeholder="Full Name *" className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white w-full" />
              <input required placeholder="Phone Number *" className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white w-full" />
            </div>
            <input required type="email" placeholder="Email Address *" className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white w-full" />
            <select className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white w-full">
              <option value="">Property Interest</option>
              <option>Buy a Property</option>
              <option>Sell a Property</option>
              <option>Rent a Property</option>
              <option>Investment Advisory</option>
            </select>
            <select className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white w-full">
              <option value="">Budget Range</option>
              <option>Below $500K</option>
              <option>$500K – $1M</option>
              <option>$1M – $3M</option>
              <option>$3M – $5M</option>
              <option>Above $5M</option>
            </select>
            <div className="grid md:grid-cols-2 gap-4">
              <input placeholder="Preferred Area" className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white w-full" />
              <select className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white w-full">
                <option value="">Timeline</option>
                <option>Urgent</option>
                <option>Within 3 months</option>
                <option>Within 6 months</option>
                <option>Just exploring</option>
              </select>
            </div>
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-bold rounded-lg hover:shadow-lg hover:shadow-gold-500/25 transition-all text-lg">
              Book Free Consultation →
            </button>
          </motion.form>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-navy-800/60 p-12 rounded-2xl border border-navy-700/50 text-center">
            <p className="text-5xl mb-4">🎉</p>
            <h3 className="text-2xl font-bold text-gold-400 mb-2">Consultation Booked!</h3>
            <p className="text-gray-400">We&apos;ll contact you within 2 hours to confirm your appointment.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
