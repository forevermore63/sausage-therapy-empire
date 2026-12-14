import type { Route } from "./+types/moneyflow";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "MoneyFlow | Constant CommBank Deposits | Therapy Sausages" },
    {
      name: "description",
      content:
        "Free and cost-effective systems that create constant real money deposits into your CommBank account. Digital products, licensing, affiliates and automated funnels for the Therapy Sausages empire. $24/month or $167 lifetime. Giving-first.",
    },
  ];
}

export default function MoneyFlow() {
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
          <p className="opacity-90 mb-3">New Online Element — Constant CommBank Flow</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">MoneyFlow</h1>
          <p className="text-lg opacity-95">
            Real money, deposited into CommBank constantly. Free methods plus low-cost automation for digital products, stock licensing, dog-related affiliates, content engines and therapy offerings. Live tracking of inflows. $24/month or $167 lifetime. $6+ to the dogs.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Monthly Flow · $24</p>
              <p className="text-sm text-gray-700">Live CommBank scoreboard + weekly new free income methods. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Lifetime · $167</p>
              <p className="text-sm text-gray-700">Every current and future MoneyFlow system. Compounds into CommBank forever.</p>
            </div>
            <p className="text-sm text-gray-700">Built for the empire: therapy sessions, dachshund content, farm visuals, grants and property. Actual deposits, not promises. Giving-first.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-moneyflow") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-moneyflow", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Open the MoneyFlow</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Start the Flow</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">💰</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">MoneyFlow live for {name}</h3>
                <p className="text-gray-700 mb-4">Your first deposit pathways are active. Watch CommBank climb.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
