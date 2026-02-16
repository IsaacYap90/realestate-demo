"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";

export default function MortgageCalculator() {
  const [price, setPrice] = useState(1000000);
  const [downPct, setDownPct] = useState(25);
  const [tenure, setTenure] = useState(25);
  const [rate, setRate] = useState(3.5);

  const calc = useMemo(() => {
    const loan = price * (1 - downPct / 100);
    const monthlyRate = rate / 100 / 12;
    const n = tenure * 12;
    const monthly = monthlyRate > 0 ? (loan * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1) : loan / n;
    const totalPaid = monthly * n;
    const totalInterest = totalPaid - loan;
    return { loan, monthly, totalPaid, totalInterest };
  }, [price, downPct, tenure, rate]);

  const principalPct = (calc.loan / calc.totalPaid) * 100;

  return (
    <section id="calculator" className="py-20 px-4 bg-navy-900/50">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">AI-Powered Tool</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Mortgage Calculator</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6 bg-navy-800/60 p-6 rounded-2xl border border-navy-700/50">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-gray-400">Property Price</label>
                <span className="text-gold-400 font-semibold">${price.toLocaleString()}</span>
              </div>
              <input type="range" min={300000} max={10000000} step={50000} value={price} onChange={(e) => setPrice(+e.target.value)} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-gray-400">Down Payment</label>
                <span className="text-gold-400 font-semibold">{downPct}% (${(price * downPct / 100).toLocaleString()})</span>
              </div>
              <input type="range" min={5} max={80} step={5} value={downPct} onChange={(e) => setDownPct(+e.target.value)} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-gray-400">Loan Tenure</label>
                <span className="text-gold-400 font-semibold">{tenure} years</span>
              </div>
              <input type="range" min={5} max={35} step={1} value={tenure} onChange={(e) => setTenure(+e.target.value)} className="w-full" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-gray-400">Interest Rate</label>
                <span className="text-gold-400 font-semibold">{rate}% p.a.</span>
              </div>
              <input type="range" min={1} max={6} step={0.1} value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full" />
            </div>
          </div>

          <div className="bg-navy-800/60 p-6 rounded-2xl border border-navy-700/50 flex flex-col justify-center">
            <div className="text-center mb-6">
              <p className="text-sm text-gray-400 mb-1">Monthly Payment</p>
              <p className="text-4xl md:text-5xl font-bold text-gold-400">${Math.round(calc.monthly).toLocaleString()}</p>
              <p className="text-sm text-gray-500">per month</p>
            </div>

            {/* Simple bar chart */}
            <div className="mb-6">
              <div className="h-6 rounded-full overflow-hidden flex bg-navy-700">
                <div style={{ width: `${principalPct}%` }} className="bg-gold-500 transition-all duration-500" />
                <div style={{ width: `${100 - principalPct}%` }} className="bg-blue-500 transition-all duration-500" />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gold-500 inline-block" /> Principal</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> Interest</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 rounded-lg bg-navy-700/50">
                <p className="text-xs text-gray-400">Loan Amount</p>
                <p className="text-lg font-bold">${calc.loan.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-lg bg-navy-700/50">
                <p className="text-xs text-gray-400">Total Interest</p>
                <p className="text-lg font-bold">${Math.round(calc.totalInterest).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
