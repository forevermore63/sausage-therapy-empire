import type { Route } from "./+types/tremendousacademy";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tremendous Academy | Animal-Assisted Healing Certification | Therapy Sausages" },
    {
      name: "description",
      content:
        "Self-paced online academy to learn and facilitate animal-assisted healing with dachshund energy. Foundations to advanced. Lifetime access $497. Giving-first.",
    },
  ];
}

export default function TremendousAcademy() {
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
          <p className="opacity-90 mb-3">New Online Element — Academy Live</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tremendous Academy</h1>
          <p className="text-lg opacity-95">
            Learn the exact systems Emily Blue Richards uses to turn miniature dachshunds into powerful healing partners. Ethics, practical facilitation, NDIS pathways, corporate events, and building your own giving-first practice. Self-paced. Lifetime access. $497. $47 to the dogs.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-[#fdf6e3]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Full Academy · $497 lifetime</p>
              <p className="text-sm text-gray-700">All modules, worksheets, templates, community access and future updates. Certificate on completion.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#c45c26]/10 shadow-sm">
              <p className="font-bold text-[#c45c26]">Includes</p>
              <p className="text-sm text-gray-700">Foundations, session design, business systems, visual content, grant angles, and the full Sausage Therapy model.</p>
            </div>
            <p className="text-sm text-gray-700">From true to tremendous for you and the people you help. Immediate access on payment.</p>
          </div>
          <form
            className="bg-white rounded-2xl p-6 shadow-md border border-[#c45c26]/10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const held = JSON.parse(localStorage.getItem("st-tremendousacademy") || "[]");
              held.push({ name, email, at: new Date().toISOString() });
              localStorage.setItem("st-tremendousacademy", JSON.stringify(held));
              setDone(true);
            }}
          >
            {!done ? (
              <>
                <h2 className="text-xl font-bold text-[#2d5016]">Enrol in the Academy</h2>
                <input className="w-full border rounded-xl px-4 py-3" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className="w-full border rounded-xl px-4 py-3" type="email" placeholder="Email for access" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button className="w-full bg-[#c45c26] text-white font-semibold py-3 rounded-full">Enrol Now</button>
              </>
            ) : (
              <div className="text-center py-6">
                <p className="text-5xl mb-3">🎓</p>
                <h3 className="text-2xl font-bold text-[#2d5016] mb-2">Welcome to the Academy, {name}</h3>
                <p className="text-gray-700 mb-4">Payment link on its way. Your first module unlocks the moment it clears.</p>
                <Link to="/" className="bg-[#c45c26] text-white font-semibold px-6 py-3 rounded-full inline-block">Explore the Empire →</Link>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
