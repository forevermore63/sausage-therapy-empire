import type { Route } from "./+types/sausagevault";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SausageVault | Secure Digital Empire | Therapy Sausages" },
    {
      name: "description",
      content:
        "SausageVault secures and multiplies your digital products, memberships and free methods for constant CommBank inflows. $42/month or $297 lifetime. $12 to the dogs.",
    },
  ];
}

export default function SausageVault() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">SausageVault</h1>
          <p className="text-lg opacity-95">
            The secure vault for the empire. Houses digital products (Sausage Dog Starter Kit expansions, Foundations Course, Inner Circle), memberships, visual content licensing, NDIS tools and free method pipelines. Multiplies inflows into CommBank while protecting and scaling the dream. $12 monthly to dog welfare. From true to tremendous.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">SausageVault · $42/month</p>
              <p className="text-sm text-gray-700">Vault access + product multipliers + CommBank dashboard. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">SausageVault Lifetime · $297</p>
              <p className="text-sm text-gray-700">Permanent vault + all future digital expansions and multipliers.</p>
            </div>
            <p className="text-sm text-gray-700">Giving-first: $12 to the dogs. Includes Starter Kit upgrades, course access, membership perks, visual pipelines and NDIS tools. Immediate on hold.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-sausagevault") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-sausagevault", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Enter the Vault</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for vault access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Secure the Vault</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🔒</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">The vault is open for you</h3>
                <p className="text-gray-700 mb-4">{name}, digital products and multipliers are unlocking. Inflows are securing the dream.</p>
                <Link to="/prosperityforge" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Activate ProsperityForge →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
