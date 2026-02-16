"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  { q: "What type of property are you looking for?", options: ["HDB", "Condominium", "Landed", "Commercial"] },
  { q: "What's your budget range?", options: ["$300K – $500K", "$500K – $1M", "$1M – $3M", "$3M – $5M+"] },
  { q: "Preferred location?", options: ["Central (Orchard, Marina Bay)", "East (Tampines, Bedok)", "West (Jurong, Clementi)", "North (Woodlands, Yishun)"] },
  { q: "Must-have amenities?", options: ["Swimming Pool & Gym", "Near MRT Station", "Near Schools", "All of the Above"] },
  { q: "What's your timeline?", options: ["Urgent (< 1 month)", "Within 3 months", "Within 6 months", "Just exploring"] },
];

const matchResults: Record<string, { name: string; price: string; type: string }[]> = {
  HDB: [
    { name: "5-Room HDB @ Tampines", price: "$580,000", type: "HDB" },
    { name: "4-Room HDB @ Clementi", price: "$450,000", type: "HDB" },
  ],
  Condominium: [
    { name: "The Sail @ Marina Bay", price: "$1,850,000", type: "Condo" },
    { name: "Parc Riviera @ West Coast", price: "$1,200,000", type: "Condo" },
  ],
  Landed: [
    { name: "Semi-D @ Bukit Timah", price: "$4,500,000", type: "Landed" },
    { name: "Terrace @ Serangoon", price: "$3,200,000", type: "Landed" },
  ],
  Commercial: [
    { name: "Shop Unit @ Bugis", price: "$2,800,000", type: "Commercial" },
    { name: "Office @ Tanjong Pagar", price: "$1,500,000", type: "Commercial" },
  ],
};

export default function PropertyQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [lead, setLead] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (step < questions.length - 1) setStep(step + 1);
    else setShowResults(true);
  };

  const matched = matchResults[answers[0]] || matchResults["HDB"];

  return (
    <section id="quiz" className="py-20 px-4 bg-navy-900/50">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-gold-400 text-sm tracking-[0.2em] uppercase text-center mb-2">AI-Powered</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Property Matching Quiz</h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="bg-navy-800/80 backdrop-blur rounded-2xl p-8 border border-navy-700/50">
              <div className="flex justify-between mb-6">
                {questions.map((_, i) => (
                  <div key={i} className={`h-1 flex-1 mx-1 rounded-full ${i <= step ? "bg-gold-500" : "bg-navy-700"}`} />
                ))}
              </div>
              <p className="text-sm text-gold-400 mb-2">Question {step + 1} of {questions.length}</p>
              <h3 className="text-xl font-semibold mb-6">{questions[step].q}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {questions[step].options.map((opt) => (
                  <button key={opt} onClick={() => handleAnswer(opt)} className="p-4 text-left rounded-xl border border-navy-600 hover:border-gold-500 hover:bg-navy-700/50 transition-all text-gray-300 hover:text-white">
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-navy-800/80 backdrop-blur rounded-2xl p-8 border border-navy-700/50">
              <h3 className="text-2xl font-bold text-gold-400 mb-2">🏠 Your Matched Properties</h3>
              <p className="text-gray-400 mb-6">Based on your preferences, here are our top picks:</p>
              <div className="space-y-3 mb-8">
                {matched.map((m) => (
                  <div key={m.name} className="flex justify-between items-center p-4 rounded-lg bg-navy-700/50 border border-navy-600">
                    <div>
                      <p className="font-semibold">{m.name}</p>
                      <p className="text-sm text-gray-400">{m.type}</p>
                    </div>
                    <p className="text-gold-400 font-bold">{m.price}</p>
                  </div>
                ))}
              </div>
              {!submitted ? (
                <div>
                  <p className="text-sm text-gray-400 mb-4">Get the full report — leave your details:</p>
                  <div className="grid gap-3">
                    <input placeholder="Your Name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white" />
                    <input placeholder="Phone Number" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white" />
                    <input placeholder="Email Address" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} className="p-3 rounded-lg bg-navy-700 border border-navy-600 focus:border-gold-500 outline-none text-white" />
                    <button onClick={() => setSubmitted(true)} className="p-3 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-gold-500/25 transition-all">
                      Get Full Report →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-2xl mb-2">✅</p>
                  <p className="text-gold-400 font-semibold">Thank you, {lead.name}!</p>
                  <p className="text-gray-400 text-sm">We&apos;ll send your personalized report within 24 hours.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
