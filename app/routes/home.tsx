import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Therapy Sausages • Healing Hearts with Every Wag | Empire Platform" },
    {
      name: "description",
      content:
        "Real dachshund therapy • Gold Coast, Noosa & Forevermore Farm. From true to tremendous: InfinityForge, MomentumForge, AbundanceForge and the full live empire. NDIS-friendly. Giving-first.",
    },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-[#fdf6e3]/95 backdrop-blur border-b border-[#c45c26]/20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-[#c45c26]">
            <span className="text-2xl">🐾</span> Therapy Sausages
          </Link>
          <Link to="/book" className="bg-[#c45c26] text-white px-4 py-2 rounded-full text-sm">Book</Link>
        </div>
      </header>

      <section className="hero-gradient text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Healing Hearts<br />with Every Wag</h1>
          <p className="text-xl opacity-95 mb-6">Led by Emily Blue Richards.<br />From true to tremendous: InfinityForge, MomentumForge, AbundanceForge and the full live empire.<br />NDIS-friendly. Giving-first.</p>
          <div className="flex flex-wrap justify-center gap-4 text-lg font-semibold">
            <div>247+ Hearts Healed</div>
            <div>$18.4k Given Back to Dogs</div>
            <div>62 NDIS Sessions</div>
            <div>∞ Wags Delivered</div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#fdf6e3]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#2d5016] mb-10">Brand New — 9 December 2026 True to Tremendous</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">∞</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">InfinityForge</h3>
              <p className="text-sm text-gray-700 my-2">Infinite compounding of free methods into constant CommBank inflows. $38/month or $257 lifetime. $9+ to the dogs.</p>
              <Link to="/infinityforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter InfinityForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🚀</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">MomentumForge</h3>
              <p className="text-sm text-gray-700 my-2">Unstoppable momentum of free methods into constant CommBank inflows. $32/month or $217 lifetime. $7+ to the dogs.</p>
              <Link to="/momentumforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter MomentumForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🌾</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">AbundanceForge</h3>
              <p className="text-sm text-gray-700 my-2">Overflowing free methods into constant CommBank inflows. $35/month or $237 lifetime. $8+ to the dogs.</p>
              <Link to="/abundanceforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter AbundanceForge →</Link>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">💓</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">PulseForge</h3>
              <p className="text-sm text-gray-700 my-2">Live heartbeat of free methods into constant CommBank inflows. $34/month or $227 lifetime. $8+ to the dogs.</p>
              <Link to="/pulseforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter PulseForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">💡</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">BeaconForge</h3>
              <p className="text-sm text-gray-700 my-2">Self-promoting beacon for visibility and free content pipelines. $28/month or $197 lifetime. $6+ to the dogs.</p>
              <Link to="/beaconforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter BeaconForge →</Link>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🌊</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">TideForge</h3>
              <p className="text-sm text-gray-700 my-2">Tidal surges of free methods into constant CommBank inflows. $36/month or $242 lifetime. $9+ to the dogs.</p>
              <Link to="/tideforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter TideForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🔥</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">FlameForge</h3>
              <p className="text-sm text-gray-700 my-2">Special flame alignment for wealth actions and free stacks. $31/month or $207 lifetime. $7+ to the dogs.</p>
              <Link to="/flameforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter FlameForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🔒</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">VaultForge</h3>
              <p className="text-sm text-gray-700 my-2">Secure vault of compounded free streams and empire assets. $41/month or $277 lifetime. $10+ to the dogs.</p>
              <Link to="/vaultforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter VaultForge →</Link>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🌊</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">RiverForge</h3>
              <p className="text-sm text-gray-700 my-2">Continuous cashflow river into constant CommBank inflows. $33/month or $227 lifetime. $8+ to the dogs.</p>
              <Link to="/riverforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter RiverForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🏔️</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">SummitForge</h3>
              <p className="text-sm text-gray-700 my-2">Peak tremendous growth accelerator & empire summit. $29/month or $217 lifetime. $7+ to the dogs.</p>
              <Link to="/summitforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter SummitForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🔗</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">NexusForge</h3>
              <p className="text-sm text-gray-700 my-2">Central empire hub connecting every forge for unified compounding. $39/month or $267 lifetime. $10+ to the dogs.</p>
              <Link to="/nexusforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter NexusForge →</Link>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🌊</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">CascadeForge</h3>
              <p className="text-sm text-gray-700 my-2">Multi-stream passive cascade into constant CommBank inflows. $37/month or $247 lifetime. $9+ to the dogs.</p>
              <Link to="/cascadeforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter CascadeForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">🌅</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">HorizonForge</h3>
              <p className="text-sm text-gray-700 my-2">Tremendous growth accelerator & long-horizon vision engine. $27/month or $197 lifetime. $6+ to the dogs.</p>
              <Link to="/horizonforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter HorizonForge →</Link>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">💰</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">PayoutForge</h3>
              <p className="text-sm text-gray-700 my-2">Constant CommBank inflows dashboard & free methods. $29/month or $197 lifetime.</p>
              <Link to="/payoutforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter PayoutForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">📢</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">AmplifyForge</h3>
              <p className="text-sm text-gray-700 my-2">Self-promoting traffic & content engine. $19/month or $147 lifetime.</p>
              <Link to="/amplifyforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter AmplifyForge →</Link>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow border border-[#c45c26]/10 text-center card-hover">
              <p className="text-4xl mb-3">💰</p>
              <h3 className="text-2xl font-bold text-[#c45c26]">TreasuryForge</h3>
              <p className="text-sm text-gray-700 my-2">Live perpetual revenue & CommBank payout dashboard. $47/month or $397 lifetime.</p>
              <Link to="/treasuryforge" className="inline-block bg-[#c45c26] text-white px-5 py-2 rounded-full text-sm font-semibold">Enter TreasuryForge →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 text-center">
        <Link to="/wisdomforge" className="text-[#c45c26] underline mx-3">WisdomForge</Link>
        <Link to="/ledgerforge" className="text-[#c45c26] underline mx-3">LedgerForge</Link>
        <Link to="/sparkforge" className="text-[#c45c26] underline mx-3">SparkForge</Link>
        <Link to="/packcircle" className="text-[#c45c26] underline mx-3">PackCircle</Link>
        <Link to="/retreatforge" className="text-[#c45c26] underline mx-3">RetreatForge</Link>
        <Link to="/merchforge" className="text-[#c45c26] underline mx-3">MerchForge</Link>
        <Link to="/book" className="text-[#c45c26] underline mx-3">Book a Session</Link>
        <Link to="/farm" className="text-[#c45c26] underline mx-3">Forevermore Farm</Link>
      </section>
    </div>
  );
}
