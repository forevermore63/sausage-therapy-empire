import type { Route } from "./+types/orbitforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "OrbitForge | Compounding Presence Membership | Therapy Sausages" },
    {
      name: "description",
      content:
        "OrbitForge: the compounding membership that orbits the pack. Daily micro-presence, weekly live, monthly deep systems. From $97/month. Giving-first. From true to tremendous.",
    },
  ];
}

export default function OrbitForge() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("monthly");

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
          <p className="opacity-90 mb-3">Brand new online element — 29 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">OrbitForge</h1>
          <p className="text-lg opacity-95">
            The membership that orbits the pack. Daily micro-presence drops, weekly PackLive seats, monthly deep systems and empire awareness. Compounding calm and impact. $25 of every month supports dog welfare and free places.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">OrbitForge · $97/month</p>
              <p className="text-sm text-gray-700">Full orbit: daily drops, weekly live, monthly deep dive, priority booking path. Cancel anytime. $25 monthly to dog welfare.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Annual Orbit · $897</p>
              <p className="text-sm text-gray-700">Save two months. Full year of compounding presence. $250 to dog welfare.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Built so the remaining pack’s presence becomes perpetual while the empire expands. Access opens on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-orbitforge") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-orbitforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Claim OrbitForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for membership access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="monthly">Monthly Orbit · $97</option>
                  <option value="annual">Annual Orbit · $897</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enter OrbitForge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🌍</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">OrbitForge is open</h3>
                <p className="text-gray-700 mb-4">{name}, your first orbit and access path arrive within the hour. Presence compounds.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
