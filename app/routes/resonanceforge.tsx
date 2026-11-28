import type { Route } from "./+types/resonanceforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResonanceForge | Pack Presence Audio Library | Therapy Sausages" },
    {
      name: "description",
      content:
        "ResonanceForge: the audio library of dachshund pack presence, guided calm, and awareness frequencies. Lifetime from $147. Giving-first. From true to tremendous.",
    },
  ];
}

export default function ResonanceForge() {
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("lifetime");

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ResonanceForge</h1>
          <p className="text-lg opacity-95">
            The audio library that carries the pack’s calm anywhere. Guided presence tracks, nervous-system safety frequencies, mould-awareness soundscapes and daily soft drops. Instant download. Lifetime updates. $40 of every enrolment supports dog welfare and free places.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">ResonanceForge · Lifetime $147</p>
              <p className="text-sm text-gray-700">Full library: Pack Presence Rituals, Daily Soft Drops, Awareness Frequencies, Integration Tracks. Instant access. Lifetime updates. Certificate included.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Monthly Resonance · $19/month</p>
              <p className="text-sm text-gray-700">Ongoing new tracks + live audio drops. Cancel anytime. $5 monthly to dog welfare.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Built so the remaining pack’s presence multiplies while the empire expands. Access opens on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-resonanceforge") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-resonanceforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Claim ResonanceForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for audio access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="lifetime">Lifetime Library · $147</option>
                  <option value="monthly">Monthly Resonance · $19</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enter ResonanceForge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🎵</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">ResonanceForge is open</h3>
                <p className="text-gray-700 mb-4">{name}, your first tracks and access path arrive within the hour. The calm multiplies.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
