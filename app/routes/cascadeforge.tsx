import type { Route } from "./+types/cascadeforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CascadeForge | Multi-Stream CommBank Cascade | Therapy Sausages" },
    {
      name: "description",
      content:
        "CascadeForge stacks free and ultra-low-cost passive streams so money cascades constantly into your CommBank. $37/month or $247 lifetime. $9+ to the dogs. From true to tremendous.",
    },
  ];
}

export default function CascadeForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 4 December 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">CascadeForge</h1>
          <p className="text-lg opacity-95">
            The multi-stream cascade that turns free and cost-effective methods into constant CommBank inflows. Stack dachshund visual licensing, micro-digital products, affiliate bridges, grant micro-wins, and presence drops so money keeps cascading while you live the dream. $9 of every month fuels dog welfare and free therapy places. Engineered for perpetual payouts.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">CascadeForge · $37/month</p>
              <p className="text-sm text-gray-700">Daily cascade drops + multi-stream dashboard + CommBank routing automation tips. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">CascadeForge Lifetime · $247</p>
              <p className="text-sm text-gray-700">One-time access to every future stream expansion. Highest compounding leverage.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $9 to the dogs. Free methods include stock photo pipelines, micro-grants, content licensing of pack moments, and low-effort digital drops. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-cascadeforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-cascadeforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Open the Cascade</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for cascade access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start the Cascade</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🌊</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The cascade is flowing for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first multi-stream drop and CommBank visibility arrive within the hour. Money is already cascading toward the dream.</p>
                <Link to="/horizonforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer HorizonForge for the long vision →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
