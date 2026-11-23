import type { Route } from "./+types/retreatforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "RetreatForge | Virtual & Farm Dachshund Retreats | Therapy Sausages" },
    {
      name: "description",
      content:
        "RetreatForge: deep healing retreats with the pack — virtual or at Forevermore Farm. From $297. Giving-first to dog welfare. From true to tremendous.",
    },
  ];
}

export default function RetreatForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 24 November 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">RetreatForge</h1>
          <p className="text-lg opacity-95">
            Immersive healing with the pack. Virtual multi-day retreats or in-person at Forevermore Farm when the land is ready. Structured presence, regulation tools, and the dogs as the living medicine. Portion of every booking supports dog welfare. The retreat that turns true into tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">RetreatForge · From $297</p>
              <p className="text-sm text-gray-700">Virtual 3-day packs or farm experiences. Guided sessions, exclusive materials, aftercare path. Enquire for custom groups.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum 20% to dog welfare. Built for deep work. Hold saves your place until payment link attaches.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-retreatforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-retreatforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Enter RetreatForge</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for retreat details" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Claim RetreatForge</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🏕️</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">RetreatForge is open</h3>
                <p className="text-gray-700 mb-4">{name}, your retreat path and first materials arrive within the hour. The pack is waiting.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
