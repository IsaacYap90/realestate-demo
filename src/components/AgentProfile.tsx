"use client";
import { motion } from "framer-motion";

const stats = [
  { num: "200+", label: "Transactions Closed" },
  { num: "$500M+", label: "Total Volume" },
  { num: "15", label: "Years Experience" },
  { num: "98%", label: "Client Satisfaction" },
];

const awards = ["Top Producer Award 2023", "Platinum Achiever 2022", "Chairman's Round Table 2021", "Rising Star Award 2015"];

export default function AgentProfile() {
  return (
    <section id="agent" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">Meet Your Agent</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Alex Tan Wei Ming</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col items-center">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center mb-4">
              <span className="text-6xl">👤</span>
            </div>
            <p className="text-lg font-semibold">Alex Tan Wei Ming 陈伟明</p>
            <p className="text-gold-400 text-sm">Senior Associate Director</p>
            <p className="text-gray-500 text-xs mt-1">CEA Reg. No: R012345A</p>
            <p className="text-gray-500 text-xs">Agency: PropNex Realty Pte Ltd</p>
            <p className="text-gray-500 text-xs">License No: L3008022J</p>
          </motion.div>

          <div className="md:col-span-2 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((s) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center p-4 bg-navy-800/60 rounded-xl border border-navy-700/50">
                  <p className="text-2xl font-bold text-gold-400">{s.num}</p>
                  <p className="text-xs text-gray-400">{s.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-navy-800/60 p-5 rounded-xl border border-navy-700/50">
              <h4 className="text-gold-400 font-semibold mb-3">About</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                With over 15 years of experience in Singapore&apos;s dynamic property market, I specialize in luxury condominiums, landed properties, and investment portfolios. My AI-powered approach combines deep market knowledge with cutting-edge technology to deliver exceptional results for every client.
              </p>
            </div>

            <div className="bg-navy-800/60 p-5 rounded-xl border border-navy-700/50">
              <h4 className="text-gold-400 font-semibold mb-3">🏆 Awards & Recognition</h4>
              <div className="grid grid-cols-2 gap-2">
                {awards.map((a) => (
                  <p key={a} className="text-sm text-gray-400 flex items-center gap-2">
                    <span className="text-gold-500">★</span> {a}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
