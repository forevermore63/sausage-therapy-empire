import type { Route } from "./+types/eternalflow";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "EternalFlow | Endless Revenue Streams | Therapy Sausages" },
    {
      name: "description",
      content:
        "EternalFlow creates endless free and cost-effective revenue streams into your CommBank. $39/month or $267 lifetime. $10 to the dogs. From true to tremendous.",
    },
  ];
}

export default function EternalFlow() {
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
          <p className="opacity-90 mb-3">Brand new online element — 11 December 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">EternalFlow</h1>
          <p className="text-lg opacity-95">
            The eternal flow. Endless free methods: automated visual content pipelines, stock licensing of the dachshund pack, digital product drops, NDIS-friendly presence, grant alerts and affiliate systems flowing constantly into CommBank. $10 of every month supports dog welfare. The dream compounds forever from true to tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">EternalFlow · $39/month</p>
              <p className="text-sm text-gray-700">Eternal dashboard + daily flow methods + CommBank tracking. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">EternalFlow Lifetime · $267</p>
              <p className="text-sm text-gray-700">Lifetime access to all future flow expansions. Infinite compounding streams.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: $10 to the dogs. Methods include content licensing, digital drops, micro-grants, NDIS presence and automated pipelines. Immediate access on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-eternalflow") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-eternalflow", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Enter the Flow</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for flow access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start Eternal Flow</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🌊</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The flow is eternal for you</h3>
                <p className="text-gray-700 mb-4">{name}, your first flow drop arrives soon. Streams are already compounding into the dream.</p>
                <Link to="/sausagevault" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Secure in SausageVault →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
