"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Rocket, Target, Lightbulb } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="w-full py-15 bg-[#f8fafc] relative overflow-hidden">
      
      {/* glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.08),transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Top Content */}
        <div className="text-center">
          <Badge className="flex items-center gap-2 mx-auto mb-6 bg-white text-green-700 border border-green-300 px-4 py-4 text-sm rounded-full">
            <Rocket size={18} />
            Founded in 2026
          </Badge>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            About <span className="bg-linear-to-r from-[#2A65F5] to-[#19D7B5] bg-clip-text text-transparent">Career Pilot</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Your ultimate employment and learning hub, dedicated to connecting job
            seekers, employers, and learners worldwide.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl p-8 text-white shadow-lg bg-linear-to-r from-[#2A65F5] to-[#19D7B5]"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-full bg-white/20">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Our Mission</h3>
                <p className="text-sm opacity-90">
                  Transforming career journeys worldwide
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base leading-relaxed opacity-95">
              To transform career journeys by providing access to thousands of
              opportunities, expert career advice, and comprehensive skill
              development courses that empower individuals and businesses to
              achieve their full potential.
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-8 bg-white border border-border shadow-md"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-full bg-green-500/10 text-green-500">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Our Vision
                </h3>
                <p className="text-sm text-muted-foreground">
                  A world where talent meets opportunity
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              We envision a dynamic global ecosystem where continuous learning
              drives professional growth, and every individual has the tools and
              opportunities to build their dream career with confidence.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}