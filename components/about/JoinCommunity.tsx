"use client";

import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function JoinCommunity() {
  return (
    <section className="w-full pb-16 bg-[#e4f2ff]">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-border bg-white p-10 md:p-14 text-center shadow-sm"
        >
          
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-green-500/10 text-green-500">
              <GraduationCap className="w-6 h-6" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Join Our Community
          </h2>

          {/* Description */}
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Ready to advance your career with confidence? Join thousands of
            professionals who have transformed their careers with Career Advance.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Primary Button */}
            <Button
              className="flex items-center cursor-pointer gap-2 px-6 h-11 rounded-full text-white font-semibold
              bg-linear-to-r from-[#2A65F5] to-[#19D7B5] hover:opacity-90"
            >
              Start the Journey
              <Rocket className="w-4 h-4" />
            </Button>

            {/* Secondary Button */}
            <Button
              variant="outline"
              className="flex items-center cursor-pointer gap-2 px-6 h-11 rounded-full border-2 border-[#2A65F5] text-[#2A65F5]"
            >
              View Programs
              <ArrowRight className="w-4 h-4" />
            </Button>

          </div>

        </motion.div>
      </div>
    </section>
  );
}