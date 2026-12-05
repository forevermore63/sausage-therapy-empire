import type { Route } from "./+types/summitforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SummitForge | Peak Tremendous Growth | Therapy Sausages" },
    {
      name: "description",
      content:
        "SummitForge is the peak empire accelerator that locks in tremendous growth across all systems. $29/month or $217 lifetime. $7+ to the dogs. From true to tremendous.",
    },
  ];
}

export default function SummitForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 6 December 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">SummitForge</h1>
          <p className="text-lg opacity-95">
            The peak growth summit. Automated daily summit rituals, empire-wide action stacks, integration of every forge, and compounding visibility that locks true into tremendous. $7 of every month goes to dog welfare. Designed so the dream scales relentlessly while money keeps flowing.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">SummitForge · $29/month</p>
              <p className="text-sm text-gray-700">Daily summit prompts + full empire action stacks + growth tracker. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">SummitForge Lifetime · $217</p>
              <p className="text-sm text-gray-700">Permanent access to every future peak expansion of the growth engine.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $7 to the dogs. Includes free daily summit drops, empire checklists tying NDIS, farm, content, cashflow and all forges together. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-summitforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-summitforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Open the Summit</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for summit access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Forge the Summit</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🏔️</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The summit is open for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first peak growth prompt and full empire stack arrive within the hour. The dream is already summiting.</p>
                <Link to="/riverforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer RiverForge for continuous inflows →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
