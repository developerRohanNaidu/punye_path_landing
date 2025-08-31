"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <Image
            src="/punya_path.png"
            alt="Punya Path Logo"
            width={160}
            height={160}
            className="rounded-full shadow-lg"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-extrabold text-[#FF9933] drop-shadow-lg"
        >
          Punya Path
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl text-gray-700 mt-6 max-w-2xl leading-relaxed"
        >
          Making your <span className="text-[#FF9933] font-semibold">Yatra</span> 
          stress-free with <b>Technology + Devotion</b>.  
          Let us handle the planning, so you can focus on <b>Darshan</b>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex gap-6 mt-10"
        >
          <a
            href="/trip-planner"
            className="px-6 py-3 bg-[#FF9933] text-white font-semibold rounded-xl shadow-lg hover:bg-[#cc7a29] transition"
          >
            Try AI Trip Planner
          </a>
          <a
            href="#why"
            className="px-6 py-3 border-2 border-[#FF9933] text-[#FF9933] font-semibold rounded-xl shadow-lg hover:bg-[#FF9933] hover:text-white transition"
          >
            Why Punya Path?
          </a>
        </motion.div>
      </section>

      {/* Why We Started Section */}
      <section id="why" className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#FF9933] mb-6">
          Why We Started
        </h2>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
          Every Kumbh or Yatra brings <b>millions of devotees</b> together, 
          but also challenges — 
          <span className="text-[#FF9933]"> misinformation, scams, missing persons, and poor planning</span>.  
          <br /><br />
          <b>Punya Path</b> was born from the vision to make 
          <span className="text-[#FF9933] font-semibold"> pilgrimage stress-free</span>, 
          using <b>Technology + Devotion</b>.
          <br /><br />
          Our mission is to let devotees focus on their <b>Darshan</b>, 
          while we handle the rest.
        </p>
      </section>

      {/* Features Section */}
      <section className="bg-orange-50 py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🛕", title: "Temple Guidance", desc: "Get routes & info for all important temples." },
            { icon: "🚌", title: "Smart Transport", desc: "Find buses, trains, and cabs at best prices." },
            { icon: "🤖", title: "AI Trip Planning", desc: "Plan your journey with time & budget in mind." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold text-[#FF9933] mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
