import type { Route } from "./+types/sovereignforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SovereignForge | High-Ticket Empire Operator Pathway | Therapy Sausages" },
    {
      name: "description",
      content:
        "SovereignForge: 12-month compounding operator pathway for the Therapy Sausages empire. Retreat, NDIS, digital products and permanent legacy. From $2997. Giving-first.",
    },
  ];
}

export default function SovereignForge() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("operator");

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-[#fdf6e3]/95 backdrop-blur border-b border-[#c45c26]/20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-[#c45c26]">
            <span className="text-2xl">🐾</span> Therapy Sausages
          </Link>
          <Link to="/book" className="bg-[#c45c26] text-white px-4 py-2 rounded-full text-sm">Book Full Session</Link>
        </div>
      </header>

      <section className="hero-gradient text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="opacity-90 mb-3">Brand new online element — 30 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">SovereignForge</h1>
          <p className="text-lg opacity-95">
            The high-ticket operator pathway. 12-month compounding systems for retreats, NDIS pathways, digital product empires, and permanent legacy placement inside the Therapy Sausages network. $600+ of every enrolment supports dogs and free places forever.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Sovereign Operator · $2,997</p>
              <p className="text-sm text-gray-700">Full 12-month blueprint: retreat systems, NDIS setup, digital product stacks, and priority placement. Certificate and permanent legacy tag included. $600+ to dogs.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Empire Partner · $4,997</p>
              <p className="text-sm text-gray-700">Operator path + direct collaboration window, co-branded assets, and multi-year legacy sponsorship. $1,200+ to dog welfare and free access.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Built for operators who want the full tremendous systems while funding the pack’s future. Access opens on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-sovereignforge") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-sovereignforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Claim SovereignForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for pathway access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="operator">Sovereign Operator · $2,997</option>
                  <option value="partner">Empire Partner · $4,997</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enter SovereignForge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">👑</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">SovereignForge is open</h3>
                <p className="text-gray-700 mb-4">{name}, your operator pathway and first modules arrive within the hour. The empire expands.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
