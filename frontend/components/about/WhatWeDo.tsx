"use client";

import { motion } from "framer-motion";
import { Globe, Rocket, GraduationCap, Briefcase } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Global Reach",
    desc: "Connecting job seekers, employers, and learners worldwide with localized opportunities.",
  },
  {
    icon: Rocket,
    title: "Smart Matching",
    desc: "AI-powered technology that personalizes job and course recommendations for optimal fit.",
  },
  {
    icon: GraduationCap,
    title: "Lifelong Learning",
    desc: "Comprehensive skill development courses to keep you ahead in your career journey.",
  },
  {
    icon: Briefcase,
    title: "Career Guidance",
    desc: "Expert advice and resources to navigate your professional path with confidence.",
  },
];

export default function WhatWeDo() {
  return (
    <section className="w-full py-24 bg-[#e4f2ff]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            What We Do
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We leverage smart technology and personalized matching to create meaningful
            connections between talent and opportunity.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white border border-border rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-all"
              >
                {/* Icon */}
                <div className="mx-auto mb-5 flex h-15 w-15 items-center justify-center rounded-full bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white">
                  <Icon className="h-7 w-7" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}