import type { Route } from "./+types/ledgerforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "LedgerForge | Live Impact & Sponsorship | Therapy Sausages" },
    {
      name: "description",
      content:
        "LedgerForge: transparent live impact ledger for Sausage Therapy. Sponsor sessions, hours or dog welfare. Every contribution compounds free places and pack care. From true to tremendous.",
    },
  ];
}

export default function LedgerForge() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("97");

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
          <p className="opacity-90 mb-3">Brand new online element — 26 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">LedgerForge</h1>
          <p className="text-lg opacity-95">
            The living impact ledger. See hearts healed, dollars returned to dogs and free places created. Sponsor a session, a protected hour or ongoing welfare. Every entry compounds the dream while staying fully transparent.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm text-center">
              <p className="text-3xl font-bold text-[#2d5016]">247+ Hearts Healed</p>
              <p className="text-sm text-gray-700">$18.4k given back to dogs · 62 NDIS sessions · ∞ wags delivered</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Sponsor options</p>
              <p className="text-sm text-gray-700">Protect an hour ($97) · Fund a free session ($180) · Monthly welfare ($39) · Custom impact. 100% tracked on the ledger.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Your sponsorship creates real free places and supports the remaining pack. Hold records the intent until Stripe links are live.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-ledgerforge") || "[]");
              held.push({ name, email, amount, at: new Date().toISOString() });
              localStorage.setItem("st-ledgerforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Sponsor via LedgerForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for impact confirmation" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={amount} onChange={(e) => setAmount(e.target.value)}>
                  <option value="97">Protect an Hour · $97</option>
                  <option value="180">Fund a Free Session · $180</option>
                  <option value="39">Monthly Welfare · $39</option>
                  <option value="custom">Custom Impact</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Record Sponsorship</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📒</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Ledger entry recorded</h3>
                <p className="text-gray-700 mb-4">{name}, your impact is held and will appear on the live ledger once payment links are attached. Thank you.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
