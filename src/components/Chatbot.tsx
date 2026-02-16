"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quickReplies = ["Property prices", "Loan eligibility", "Book a viewing", "Area guide"];

const botResponses: Record<string, string> = {
  "property prices": "Singapore property prices vary by type:\n• HDB: $300K–$800K\n• Condo: $800K–$3M+\n• Landed: $2M–$10M+\nWant me to check specific areas?",
  "loan eligibility": "For Singapore residents:\n• Max LTV: 75% (first property)\n• TDSR limit: 55% of income\n• Min age: 21 years\nShall I calculate your eligibility?",
  "book a viewing": "I'd love to arrange a viewing! Please share:\n1. Property type preference\n2. Preferred date & time\n3. Your contact number\nOr scroll down to our booking form! 📋",
  "area guide": "Popular areas:\n🏙 Orchard: Luxury living, $2,800/sqft\n🌊 Marina Bay: Waterfront, $3,200/sqft\n🏡 Tampines: Family-friendly, $1,200/sqft\n🚀 Jurong: Growth area, $1,100/sqft",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm Alex, your AI property assistant 🏠\nHow can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg = { from: "user", text };
    const key = Object.keys(botResponses).find((k) => text.toLowerCase().includes(k));
    const botMsg = { from: "bot", text: key ? botResponses[key] : "Thanks for your question! For detailed assistance, please call us at +65 9123 4567 or book a consultation below. I'm here to help! 😊" };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-4 w-80 sm:w-96 h-[500px] bg-navy-900 rounded-2xl border border-navy-700 shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            <div className="p-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950">
              <p className="font-bold">Alex — AI Property Assistant</p>
              <p className="text-xs opacity-80">Online • Typically replies instantly</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-line ${m.from === "user" ? "bg-gold-500 text-navy-950 rounded-br-sm" : "bg-navy-700 text-gray-200 rounded-bl-sm"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-2 flex gap-1 flex-wrap border-t border-navy-700">
              {quickReplies.map((q) => (
                <button key={q} onClick={() => send(q)} className="text-xs px-3 py-1 rounded-full bg-navy-700 text-gold-400 hover:bg-navy-600 transition-colors">
                  {q}
                </button>
              ))}
            </div>
            <div className="p-3 border-t border-navy-700 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Type a message..."
                className="flex-1 p-2 rounded-lg bg-navy-800 border border-navy-600 text-white text-sm outline-none focus:border-gold-500"
              />
              <button onClick={() => send(input)} className="px-4 py-2 bg-gold-500 text-navy-950 rounded-lg font-semibold text-sm">
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-4 w-14 h-14 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full flex items-center justify-center shadow-lg shadow-gold-500/25 z-50 hover:scale-110 transition-transform"
      >
        <span className="text-2xl">{open ? "✕" : "💬"}</span>
      </button>
    </>
  );
}
