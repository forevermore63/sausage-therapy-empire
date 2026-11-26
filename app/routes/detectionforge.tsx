import type { Route } from "./+types/detectionforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "DetectionForge | Mould & Detection Awareness Academy | Therapy Sausages" },
    {
      name: "description",
      content:
        "DetectionForge: the unique online academy teaching the Sausage Therapy pack's mould, microbial and early-detection awareness systems. Lifetime access from $297. Giving-first. From true to tremendous.",
    },
  ];
}

export default function DetectionForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 27 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">DetectionForge</h1>
          <p className="text-lg opacity-95">
            The academy that unlocks the pack’s hidden gift. Learn the systems behind the dachshunds who point to mould, microbial mass and invisible loads before they steal years. Structured modules on environmental awareness, early detection principles, safe room assessment and how to integrate this into healing practice. Lifetime access. $80 of every enrolment supports dog welfare and free places.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">DetectionForge · Lifetime $297</p>
              <p className="text-sm text-gray-700">Full modules: Invisible Load Foundations, Room Assessment Rituals, Pack Signalling Principles, Integration into Therapy, Empire Awareness Systems. Instant access. Lifetime updates. Certificate included.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Monthly Awareness · $29/month</p>
              <p className="text-sm text-gray-700">Ongoing drops + community + new modules. Cancel anytime. $8 monthly to dog welfare.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first. Built so the unique gift of the remaining pack keeps protecting others while the empire expands. Access opens on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-detectionforge") || "[]");
              held.push({ name, email, tier, at: new Date().toISOString() });
              localStorage.setItem("st-detectionforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Claim DetectionForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for academy access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <select className="w-full border rounded-xl px-4 py-3" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="lifetime">Lifetime Academy · $297</option>
                  <option value="monthly">Monthly Awareness · $29</option>
                </select>
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enter DetectionForge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🔍</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">DetectionForge is open</h3>
                <p className="text-gray-700 mb-4">{name}, your first module and access path arrive within the hour. The invisible becomes visible.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
