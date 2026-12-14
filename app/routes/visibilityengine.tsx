import type { Route } from "./+types/visibilityengine";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Visibility Engine | Free Promotion Systems | Therapy Sausages" },
    {
      name: "description",
      content:
        "Free and cost-effective systems to promote the Therapy Sausages websites, apps, Instagram and offerings. Amplify reach so more money flows into CommBank and more hearts are healed. $15/month or $117 lifetime.",
    },
  ];
}

export default function VisibilityEngine() {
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
          <p className="opacity-90 mb-3">New Online Element — Empire Visibility</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Visibility Engine</h1>
          <p className="text-lg opacity-95">
            Free and low-cost promotion engines that put every Therapy Sausages website, app, virtual session and Instagram post in front of the people who need them. More traffic, more bookings, more deposits into CommBank. $15/month or $117 lifetime. $3+ to the dogs.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Monthly Engine · $15</p>
              <p className="text-sm text-gray-700">Live visibility playbook + weekly free amplification tactics. Cancel anytime.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Lifetime · $117</p>
              <p className="text-sm text-gray-700">All current and future visibility systems. Compound reach forever.</p>
            </div>
            <p className="text-sm text-gray-700">SEO, content calendars, Instagram growth, cross-promotion, free traffic methods and referral systems that move real money.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-visibilityengine") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-visibilityengine", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Activate Visibility Engine</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Amplify Visibility</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">📣</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Visibility Engine live for {name}</h3>
                <p className="text-gray-700 mb-4">Your first free promotion pack is ready. Reach expands, money follows.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Back to Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
