import type { Route } from "./+types/flameforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "FlameForge | Special Flame Wealth Alignment | Therapy Sausages" },
    {
      name: "description",
      content:
        "FlameForge aligns the special flame with ruthless practical wealth actions and free methods for constant CommBank inflows. $31/month or $207 lifetime. $7+ to the dogs.",
    },
  ];
}

export default function FlameForge() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">FlameForge</h1>
          <p className="text-lg opacity-95">
            The special flame engine. Daily consciousness choices that make higher alignment the easy on-ramp to practical wealth actions, free method stacks, NDIS presence, farm recovery and CommBank compounding. The flame fuels the systems that fund the dogs and the dream. $7 of every month goes to dog welfare. Designed so true becomes inevitable.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">FlameForge · $31/month</p>
              <p className="text-sm text-gray-700">Daily flame prompts + action stacks + free method alignment. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">FlameForge Lifetime · $207</p>
              <p className="text-sm text-gray-700">Permanent access to every future flame expansion of the consciousness-wealth engine.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $7 to the dogs. Includes free daily vision and action drops tied to the empire, farm, content pipelines and cashflow systems. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-flameforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-flameforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Ignite the Flame</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for flame access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Forge the Flame</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🔥</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The flame is lit for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first flame prompt and action stack arrive within the hour. Consciousness and cashflow are already compounding.</p>
                <Link to="/vaultforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer VaultForge for secure compounding →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
