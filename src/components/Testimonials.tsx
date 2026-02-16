"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah & David Lim",
    role: "First-Time HDB Buyers",
    text: "As first-time buyers, we were completely lost with the HDB process. Alex guided us through every step — from the BTO ballot to key collection. He even helped us negotiate a great resale unit in Tampines when our BTO was unsuccessful. Couldn't have done it without him!",
    rating: 5,
  },
  {
    name: "Raymond Chua",
    role: "Condo Investor",
    text: "I've worked with Alex on 3 investment properties over the past 5 years. His market analysis is spot-on, and his AI tools helped me identify undervalued units before the market caught up. My portfolio has appreciated 28% — highly recommend for serious investors.",
    rating: 5,
  },
  {
    name: "The Wong Family",
    role: "HDB to Condo Upgraders",
    text: "Upgrading from our 4-room HDB to a condo with 2 kids felt overwhelming. Alex handled the timing of selling our HDB and purchasing the new condo perfectly — no double payment period. The kids love the swimming pool! Thank you, Alex!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-navy-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">Client Stories</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Our Clients Say</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="bg-navy-800/60 p-6 rounded-2xl border border-navy-700/50">
              <div className="text-gold-400 mb-3">{"★".repeat(t.rating)}</div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-gold-400 text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
