import { motion } from "framer-motion";

const coaches = [
  {
    name: "Jake Morrison",
    role: "Strength & Fat Loss",
    price: "$89",
    rating: "4.9",
    reviews: "128",
    tags: ["Powerlifting", "Fat loss", "Nutrition"],
    initials: "JM",
  },
  {
    name: "Sarah Reynolds",
    role: "Women's Fitness",
    price: "$95",
    rating: "5.0",
    reviews: "204",
    tags: ["HIIT", "Mobility", "Pre/Postnatal"],
    initials: "SR",
    featured: true,
  },
  {
    name: "Derek Kane",
    role: "Athletic Performance",
    price: "$110",
    rating: "4.8",
    reviews: "91",
    tags: ["Speed", "Agility", "Rehab"],
    initials: "DK",
  },
];

export default function App() {
  return (
    <div className="bg-[#0a0a0a] text-white font-sans">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-5 border-b border-white/10">
        <h1 className="text-lg font-medium">
          apex<span className="text-green-400">coach</span>
        </h1>
        <button className="bg-green-400 text-black px-5 py-2 rounded-full">
          Get Started
        </button>
      </div>

      <section className="grid md:grid-cols-2 gap-12 px-8 py-24 max-w-6xl mx-auto items-center">

  {/* LEFT CONTENT */}
  <div>
    <div className="flex items-center gap-4 mb-6">
      <span className="text-xs px-3 py-1 rounded-full border border-green-400/30 text-green-400 bg-green-400/10">
        NASM · ACE · NSCA
      </span>

      <span className="text-xs text-yellow-400">
        ★★★★★ 4.9 from 2,400+
      </span>
    </div>

    <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-6">
      The coach who <br />
      actually{" "}
      <span className="text-green-400">shows up</span> <br />
      for you.
    </h1>

    <p className="text-white/50 mb-6 max-w-md">
      Matched to your goals. Built for real results — not generic plans.
    </p>

    <div className="flex gap-4">
      <button className="bg-green-400 text-black px-6 py-3 rounded-lg hover:scale-105 transition">
        Book free call
      </button>

      <button className="border border-white/20 px-6 py-3 rounded-lg hover:border-green-400 transition">
        Watch how it works
      </button>
    </div>
  </div>

  {/* RIGHT CARDS */}
  <div className="space-y-6">

    {/* LIVE SESSION CARD */}
    <div className="bg-[#111] p-5 rounded-xl border border-white/10 shadow-lg">
      <div className="flex justify-between text-xs text-white/40 mb-3">
        <span className="text-green-400">● Live session in progress</span>
        <span>Today 7:00 AM</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-green-400/20 flex items-center justify-center text-green-400 font-bold">
          SR
        </div>

        <div>
          <p className="text-sm">Sarah Reynolds</p>
          <p className="text-xs text-white/40">Strength · Chicago</p>
        </div>

        <span className="ml-auto text-yellow-400 text-sm">★★★★★</span>
      </div>

      <div className="mt-4">
        <div className="h-1 bg-white/10 rounded-full">
          <div className="h-full bg-green-400 w-2/3 rounded-full"></div>
        </div>
        <p className="text-xs text-white/40 mt-2">Week 6 of 12</p>
      </div>
    </div>

    {/* STATS CARDS */}
    <div className="grid grid-cols-2 gap-4">

      <div className="bg-[#111] p-4 rounded-xl border border-white/10">
        <p className="text-xs text-white/40">Client result</p>
        <h2 className="text-xl font-semibold">-28 lbs</h2>
        <span className="text-green-400 text-xs">✔ verified</span>
      </div>

      <div className="bg-[#111] p-4 rounded-xl border border-white/10">
        <p className="text-xs text-white/40">Avg rating</p>
        <h2 className="text-xl font-semibold">4.9 ★</h2>
        <p className="text-xs text-white/40">2,400+ reviews</p>
      </div>

    </div>

    {/* EXTRA SMALL CARD (DEPTH FEEL) */}
    <div className="bg-[#111] p-4 rounded-xl border border-white/10 flex items-center justify-between">
      <p className="text-sm text-white/60">
        “Finally stopped skipping leg day”
      </p>
      <span className="text-green-400 text-sm">+18 lbs</span>
    </div>

  </div>
</section>

      {/* STATS */}
      <section className="flex justify-around py-10 border-y border-white/10 text-center">
        <div>
          <p className="text-green-400 text-xl">1,200+</p>
          <p className="text-white/40 text-sm">Coaches</p>
        </div>
        <div>
          <p className="text-green-400 text-xl">50</p>
          <p className="text-white/40 text-sm">States</p>
        </div>
        <div>
          <p className="text-green-400 text-xl">38k+</p>
          <p className="text-white/40 text-sm">Clients</p>
        </div>
      </section>

      {/* COACHES */}
      <section className="px-8 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl mb-12 text-center font-semibold">
          Top Coaches
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {coaches.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className={`rounded-2xl p-[1px] ${
                c.featured
                  ? "bg-gradient-to-r from-green-400 to-emerald-500"
                  : "bg-white/10"
              }`}
            >
              <div className="bg-[#111] rounded-2xl p-6 border border-white/10">
                <div className="w-12 h-12 bg-green-400/20 rounded-full flex items-center justify-center mb-4 text-green-400 font-bold">
                  {c.initials}
                </div>

                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-white/40 text-sm mb-4">{c.role}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {c.tags.map((t, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 bg-green-400/10 text-green-400 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-white/50 mb-2">
                  ⭐ {c.rating} • {c.reviews} reviews
                </p>

                <p className="mb-4">{c.price} / session</p>

                <button className="w-full border border-white/20 py-2 rounded hover:border-green-400">
                  View Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GOALS */}
      <section className="px-8 py-20 bg-[#0d0d0d]">
        <h2 className="text-3xl mb-10 text-center font-semibold">
          Choose Your Goal
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {["Lose weight", "Build muscle", "Athletic performance", "Full transformation"].map((g, i) => (
            <div key={i} className="bg-[#111] p-6 rounded-xl border border-white/10">
              <h3 className="mb-2">{g}</h3>
              <p className="text-white/40 text-sm">
                Personalized plans designed for your specific goal.
              </p>
            </div>
          ))}
        </div>
      </section>

     {/* TESTIMONIALS */}
<section className="px-8 py-20 max-w-5xl mx-auto">
  <h2 className="text-3xl font-semibold text-center mb-12">
    Results You Can Measure
  </h2>

  <div className="grid md:grid-cols-2 gap-6">
    
    <div className="bg-[#111] p-6 rounded-2xl border border-white/10 hover:border-green-400/30 transition">
      <p className="text-white/60 mb-4">
        "Lost 22 lbs in 4 months. Completely changed my lifestyle."
      </p>
      <p className="text-green-400 text-sm">— Client</p>
    </div>

    <div className="bg-[#111] p-6 rounded-2xl border border-white/10 hover:border-green-400/30 transition">
      <p className="text-white/60 mb-4">
        "Finally consistent with workouts and diet."
      </p>
      <p className="text-green-400 text-sm">— Client</p>
    </div>

  </div>
</section>


{/* CTA (FIXED PROFESSIONAL VERSION) */}
<section className="px-8 pb-20">
  <div className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-r from-[#0f1f14] to-[#0a0a0a] p-10 text-center shadow-xl">
    
    <h2 className="text-3xl font-semibold mb-4">
      Your first session is on us
    </h2>

    <p className="text-white/50 mb-6">
      Book a free intro call with a certified coach — no commitment.
    </p>

    <div className="flex justify-center gap-4">
      <button className="bg-green-400 text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition">
        Get Started
      </button>

      <button className="border border-white/20 px-6 py-3 rounded-full hover:border-green-400 transition">
        Learn More
      </button>
    </div>

  </div>
</section>


{/* FOOTER */}
<footer className="text-center py-10 text-white/30 text-sm border-t border-white/10">
  © 2026 ApexCoach. All rights reserved.
</footer>

      {/* FOOTER */}
      <footer className="bg-[#0a0a0a] text-center py-10 text-white/40 text-sm">
        © 2026 ApexCoach. All rights reserved.
      </footer>

    </div>
  );
}