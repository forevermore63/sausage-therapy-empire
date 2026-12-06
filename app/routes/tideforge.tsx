import type { Route } from "./+types/tideforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "TideForge | Tidal Passive Surges | Therapy Sausages" },
    {
      name: "description",
      content:
        "TideForge creates tidal surges of free and cost-effective methods flowing constantly into your CommBank. $36/month or $242 lifetime. $9+ to the dogs. From true to tremendous.",
    },
  ];
}

export default function TideForge() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">TideForge</h1>
          <p className="text-lg opacity-95">
            The tidal surge engine. Ride free stock photo and video licensing of the pack, micro-digital drops, affiliate bridges, low-cost NDIS presence and grant micro-wins so money surges in constant tides into your CommBank while you hold the flame and the dogs. $9 of every month fuels dog welfare and free therapy places. Engineered for perpetual tidal inflows.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">TideForge · $36/month</p>
              <p className="text-sm text-gray-700">Daily tide drops + surge dashboard + free method stacks. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">TideForge Lifetime · $242</p>
              <p className="text-sm text-gray-700">One-time access to every future tide expansion. Maximum compounding surge.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $9 to the dogs. Free methods include visual content pipelines from Forevermore Farm and pack moments, micro-grants, content licensing, and automated digital product drops. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-tideforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-tideforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Open the Tide</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for tide access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start the Tide</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🌊</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The tide is surging for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first tidal drop and CommBank visibility arrive within the hour. Money is already surging toward the dream.</p>
                <Link to="/flameforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer FlameForge for the special flame →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
