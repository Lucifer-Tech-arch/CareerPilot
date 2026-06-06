"use client";

import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Star, Award } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Trusted Platform",
    desc: "Secure, reliable, and built with your career success in mind.",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    desc: "Proven track record in helping professionals achieve their career goals.",
  },
  {
    icon: Star,
    title: "Expert Guidance",
    desc: "Access to industry experts and career coaches for personalized advice.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-24 bg-[#e4f2ff]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="rounded-2xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 
          bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white shadow-lg">

          {/* LEFT CONTENT */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose Career Pilot?
            </h2>

            <div className="mt-8 space-y-6">
              {points.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="p-2 rounded-full bg-white/20">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm opacity-90">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT ICON */}
          <div className="flex-1 flex justify-center">
            <div className="relative flex items-center justify-center">

              {/* Glow rings */}
              <div className="absolute w-54 h-54 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute w-42 h-42 rounded-full bg-white/20" />
              <div className="absolute w-52 h-52 rounded-full bg-white/20" />
              {/* Main circle */}
              <div className="relative w-33 h-33 rounded-full bg-white flex items-center justify-center shadow-md">
                <Award className="h-16 w-16 text-[#19D7B5]" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}