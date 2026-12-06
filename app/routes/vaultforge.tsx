import type { Route } from "./+types/vaultforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "VaultForge | Secure Empire Vault | Therapy Sausages" },
    {
      name: "description",
      content:
        "VaultForge is the secure vault of compounded free streams, CommBank routing and empire assets for tremendous growth. $41/month or $277 lifetime. $10+ to the dogs.",
    },
  ];
}

export default function VaultForge() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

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
          <p className="opacity-90 mb-3">Brand new online element — 7 December 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">VaultForge</h1>
          <p className="text-lg opacity-95">
            The secure empire vault. Centralize every free method, visual pipeline, micro-product, NDIS funnel and cashflow stream so they compound safely into constant CommBank inflows. Protect the assets that fund the dogs, the farm and the dream. $10 of every month fuels dog welfare. Engineered for perpetual, protected growth from true to tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">VaultForge · $41/month</p>
              <p className="text-sm text-gray-700">Daily vault drops + secure dashboard + free method routing. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">VaultForge Lifetime · $277</p>
              <p className="text-sm text-gray-700">One-time access to every future vault expansion. Highest protected compounding.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $10 to the dogs. Free methods include stock pipelines, content licensing of pack and farm moments, micro-grants and automated drops. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-vaultforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-vaultforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Open the Vault</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for vault access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enter the Vault</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🔒</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The vault is open for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first secure compounding drop and CommBank visibility arrive within the hour. The empire assets are already protected and growing.</p>
                <Link to="/tideforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer TideForge for tidal surges →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
