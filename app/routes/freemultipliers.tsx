import type { Route } from "./+types/freemultipliers";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Free Multipliers | Cost-Effective CommBank Streams | Therapy Sausages" },
    {
      name: "description",
      content:
        "Practical free and low-cost methods that compound real money into your CommBank. Visual licensing, digital products, content systems and more. $27/month or $197 lifetime. Giving-first.",
    },
  ];
}

export default function FreeMultipliers() {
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
          <Link to="/book" className="bg-[#c45c26] text-white px-4 py-2 rounded-full text-sm">Book Session</Link>
        </div>
      </header>

      <section className="hero-gradient text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="opacity-90 mb-3">New Online Element — Real Money Methods</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Free Multipliers</h1>
          <p className="text-lg opacity-95">
            The exact free and cost-effective systems we use to stack real deposits into CommBank while the dogs heal. Stock photography pipelines from the pack, digital product drops, SEO content engines, affiliate alignments and grant multipliers. $27/month or $197 lifetime. $7 to the dogs.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Monthly Multipliers · $27</p>
              <p className="text-sm text-gray-700">Live dashboard of active free methods + weekly new multipliers. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Lifetime · $197</p>
              <p className="text-sm text-gray-700">All current and future free multipliers. Compound forever.</p>
            </div>
            <p className="text-sm text-gray-700">Proven on the empire: visual licensing, content systems, digital products. Immediate access. Real pathways to paid CommBank deposits.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-freemultipliers") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-freemultipliers", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Activate Free Multipliers</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start Multiplying</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">💸</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Multipliers activated for {name}</h3>
                <p className="text-gray-700 mb-4">Your first free method pack is ready. Streams begin compounding into CommBank.</p>
                <Link to="/sausagevault" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Secure in Vault →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
