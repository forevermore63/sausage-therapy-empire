import type { Route } from "./+types/wisdomforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "WisdomForge | Therapy Empire Academy | Therapy Sausages" },
    {
      name: "description",
      content:
        "WisdomForge: the complete online academy for building animal-assisted therapy empires, NDIS pathways, detection awareness and resilience systems. Lifetime access from $497. Giving-first. From true to tremendous.",
    },
  ];
}

export default function WisdomForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 26 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">WisdomForge</h1>
          <p className="text-lg opacity-95">
            The complete academy that turns the Sausage Therapy dream into systems others can run. Structured modules on animal-assisted practice, NDIS-friendly delivery, detection-dog awareness, resilience rituals and empire compounding. Lifetime access. $120 of every enrolment supports dog welfare and free places.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">WisdomForge · Lifetime $497</p>
              <p className="text-sm text-gray-700">Full modules: Therapy Pack Foundations, NDIS Pathways, Detection Awareness, Resilience Systems, Empire Compounding. Instant access. Lifetime updates. Certificate included.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Monthly Circle · $39/month</p>
              <p className="text-sm text-gray-700">Ongoing modules + live drops + community access. Cancel anytime. $10 monthly to dog welfare.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Built so the pack, the land and free healing places keep expanding while you learn. Access opens on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-wisdomforge") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-wisdomforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Claim WisdomForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for academy access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="lifetime">Lifetime Academy · $497</option>
                  <option value="monthly">Monthly Circle · $39</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enter WisdomForge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📚</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">WisdomForge is open</h3>
                <p className="text-gray-700 mb-4">{name}, your first module and access path arrive within the hour. The systems are ready.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
