import type { Route } from "./+types/legacyforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "LegacyForge | Long-Term Sponsorship & Giving | Therapy Sausages" },
    {
      name: "description",
      content:
        "LegacyForge: high-ticket sponsorships, multi-year giving and legacy programs that permanently expand free places, dog welfare and Forevermore Farm. From $997. Giving-first. From true to tremendous.",
    },
  ];
}

export default function LegacyForge() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("patron");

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
          <p className="opacity-90 mb-3">Brand new online element — 27 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">LegacyForge</h1>
          <p className="text-lg opacity-95">
            Forge a permanent place in the empire. Multi-year sponsorships and legacy gifts that fund free therapy places, pack recovery, land care and the next generation of detection and healing work. Transparent impact. Naming opportunities. From true to tremendous, forever.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Patron Circle · $997</p>
              <p className="text-sm text-gray-700">One-year sponsorship of 10 free sessions + named impact. Certificate and update reports.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Legacy Steward · $4,997</p>
              <p className="text-sm text-gray-700">Multi-year funding of land care + free places. Recognition on farm and impact ledger. Direct pack updates.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Empire Founder · $14,997+</p>
              <p className="text-sm text-gray-700">Permanent legacy naming, Olympic-scale positioning, full transparency dashboard. Bespoke.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Every dollar compounds free access and dog welfare. Holds open the path until payment is confirmed.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-legacyforge") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-legacyforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Claim LegacyForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for impact reports" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="patron">Patron Circle · $997</option>
                  <option value="steward">Legacy Steward · $4,997</option>
                  <option value="founder">Empire Founder · $14,997+</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Forge the Legacy</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🏛️</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Legacy is forged</h3>
                <p className="text-gray-700 mb-4">{name}, your place is held. Impact path and next steps arrive within the hour.</p>
                <Link to="/ledgerforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">View the Ledger →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
