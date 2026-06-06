"use client";

import { motion } from "framer-motion";
import { Target, Users, Zap, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission Driven",
    desc: "Transforming career journeys through accessible opportunities and expert guidance.",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "Building a dynamic ecosystem where talent meets opportunity globally.",
  },
  {
    icon: Zap,
    title: "Innovation",
    desc: "Leveraging smart technology to personalize career advancement for everyone.",
  },
  {
    icon: Heart,
    title: "Empowerment",
    desc: "Helping individuals and businesses achieve their full potential.",
  },
];

export default function OurValues() {
  return (
    <section className="w-full bg-[#e4f2ff]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Our Values
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            These core principles guide everything we do at Career Advance.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, i) => {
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
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-blue-400">
                  <Icon className="h-6 w-6" />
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