import type { Route } from "./+types/beaconforge";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "BeaconForge | Tremendous Visibility Engine | Therapy Sausages" },
    {
      name: "description",
      content:
        "BeaconForge lights the self-promoting beacon for free content, stock pipelines, digital products and constant CommBank inflows. $28/month or $197 lifetime. $6+ to the dogs. From true to tremendous.",
    },
  ];
}

export default function BeaconForge() {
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
          <p className="opacity-90 mb-3">Brand new online element — 8 December 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">BeaconForge</h1>
          <p className="text-lg opacity-95">
            The tremendous visibility engine. Light the self-promoting beacon so farm life, pack moments, therapy wisdom and digital products find their way to stock sites, creator platforms, affiliates and buyers. Free and cost-effective methods compound into constant CommBank inflows while the beacon draws more. $6 of every month to the dogs. Designed so true becomes visible and tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">BeaconForge · $28/month</p>
              <p className="text-sm text-gray-700">Beacon drops + visibility stacks + free promotion pipelines. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">BeaconForge Lifetime · $197</p>
              <p className="text-sm text-gray-700">Permanent access to every future beacon expansion. Maximum self-promotion compounding.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: minimum $6 to the dogs. Includes free visual content pipelines, stock licensing strategies, affiliate bridges, micro-product drops and NDIS presence amplification. Access opens immediately on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-beaconforge") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-beaconforge", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Light the Beacon</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for beacon access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Activate the Beacon</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">💡</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The beacon is lit for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first visibility drop and free method stack arrive within the hour. The dream is already becoming more visible and tremendous.</p>
                <Link to="/pulseforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Layer PulseForge for the live heartbeat →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
