"use client";

import { motion } from "framer-motion";
import { FileText, Users, Brain, ArrowRight, UserCheck } from "lucide-react";

const steps = [
    {
        icon: FileText,
        title: "Post Your Job",
        desc: "Create AI-optimized job descriptions in seconds with ATS-friendly formatting.",
    },
    {
        icon: Users,
        title: "AI Matches Talent",
        desc: "Automatically rank candidates based on skills, experience, and cultural fit.",
    },
    {
        icon: Brain,
        title: "AI Mock Interview",
        desc: "Practice interviews with AI and get instant feedback with detailed scorecards.",
    },
    {
        icon: UserCheck,
        title: "Hire & Manage",
        desc: "Schedule interviews, evaluate candidates, and onboard seamlessly.",
    },
];

export default function StepsSection() {
    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 
  bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.15),transparent_40%),
      radial-gradient(circle_at_80%_50%,rgba(34,197,94,0.15),transparent_40%)]"
            />

            {/* Soft Blobs */}

            <div className="absolute -top-32 -left-32 w-100 h-100 bg-blue-400/20 rounded-full blur-[120px]" />
            <div className="absolute top-20 right-0 w-100 h-100 bg-green-400/20 rounded-full blur-[120px]" />

            <div className="relative max-w-6xl mx-auto px-6 text-center">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm mb-4">
                    ✨ How it works
                </div>

                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    Hire Smarter in{" "}
                    <span className="bg-linear-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
                        4 Easy Steps
                    </span>
                </h2>

                <p className="text-muted-foreground max-w-2xl mx-auto mb-14">
                    From AI-powered job posting to smart hiring workflows — everything in one place.
                </p>

                {/* Steps */}
                <div className="grid md:grid-cols-4 gap-8 relative">

                    {/* Connector Line */}
                    <div className="hidden md:block absolute top-10 left-1/2 -translate-x-1/2 w-[85%] h-0.5 
  bg-linear-to-r from-transparent via-blue-300/60 to-transparent 
  rounded-full blur-[1px] z-0"
                    />

                    {steps.map((step, i) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                viewport={{ once: true }}
                                className="relative z-10"
                            >
                                {/* ICON WITH GLOW (NEW) */}
                                <div className="relative mx-auto mb-6 w-16 h-16 flex items-center justify-center">

                                    {/* Glow */}
                                    <div
                                        className={`absolute inset-0 rounded-2xl blur-2xl opacity-40 ${i === 0
                                            ? "bg-blue-400"
                                            : i === 1
                                                ? "bg-green-400"
                                                : i === 2
                                                    ? "bg-purple-400"
                                                    : "bg-teal-400"
                                            }`}
                                    />

                                    {/* Icon Box */}
                                    <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl 
                    bg-linear-to-br from-blue-500 to-green-500 text-white shadow-lg">
                                        <Icon size={28} />
                                    </div>
                                </div>

                                {/* Card */}
                                <div className="p-6 rounded-2xl bg-white/70 backdrop-blur-md shadow-md hover:shadow-xl transition">
                                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
                {/* CTA Button */}
                <div className="mt-16 flex justify-center">
                    <button
                        className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full 
    bg-linear-to-r from-blue-500 via-cyan-500 to-green-500 text-white font-medium text-lg 
    shadow-lg hover:shadow-xl transition-all cursor-pointer duration-300 hover:scale-105"
                    >
                        {/* Glow Effect */}
                        <span className="absolute inset-0 rounded-full bg-linear-to-r from-purple-500 to-indigo-500 blur-xl opacity-30 group-hover:opacity-50 transition" />

                        {/* Content */}
                        <span className="relative flex items-center gap-2">
                            <Brain size={18} />
                            Try AI Interview Trainer
                            <ArrowRight className="group-hover:translate-x-1 transition" size={18} />
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
}