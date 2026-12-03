import type { Route } from "./+types/horizonforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "HorizonForge | Tremendous Growth Accelerator | Therapy Sausages" },
    {
      name: "description",
      content:
        "HorizonForge is the long-horizon vision and automated action engine that grows the Sausage Therapy dream from true to tremendous. $27/month or $197 lifetime. $6+ to the dogs.",
    },
  ];
}

export default function HorizonForge() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">HorizonForge</h1>
          <p className="text-lg opacity-95">
            The tremendous growth accelerator. Daily vision rituals, automated next-action stacks, empire expansion checklists, and live impact compounding that keeps the dream expanding while money flows in. $6 of every month goes to dog welfare. Designed so true becomes inevitable and tremendous becomes the new baseline.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">HorizonForge · $27/month</p>
              <p className="text-sm text-gray-700">Daily tremendous prompts + action stacks + long-horizon tracker. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">HorizonForge Lifetime · $197</p>
              <p className="text-sm text-gray-700">Permanent access to every future expansion of the vision engine.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $6 to the dogs. Includes free daily vision drops, empire checklists tied to NDIS, farm, content, and cashflow systems. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-horizonforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-horizonforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Open the Horizon</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for vision access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Forge the Horizon</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🌅</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The horizon is open for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first tremendous prompt and action stack arrive within the hour. The dream is already expanding.</p>
                <Link to="/cascadeforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer CascadeForge for constant inflows →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
