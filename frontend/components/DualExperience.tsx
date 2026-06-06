"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Briefcase, User, Sparkles } from "lucide-react";

export default function DualExperience() {
    return (
        <section className="w-full py-20 px-6 md:px-12 bg-background">

            {/* Heading */}
            <div className="text-center mb-29">
                <span className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-full bg-green-100 text-green-700 border border-green-200">
                    <Sparkles className="w-4 h-4" />
                    SEE IT IN ACTION
                </span>

                <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">
                    One Platform.{" "}
                    <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent">Two Powerful Experiences.</span>
                </h2>
            </div>

            <div className="space-y-24">

                {/* ================= EMPLOYERS ================= */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-blue-500/10 text-blue-600 mb-4">
                            <Briefcase size={16} /> For Employers
                        </span>

                        <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                            Hire Faster with AI-Powered Candidate Tracking
                        </h3>

                        <p className="text-muted-foreground mb-6">
                            Post jobs, screen applicants with AI scoring, schedule interviews,
                            and manage your hiring pipeline — all from a single intelligent dashboard.
                        </p>

                        <button className="inline-flex items-center gap-2 bg-linear-to-r from-indigo-600 to-green-500 text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition">
                            Start Hiring Free <ArrowRight size={18} />
                        </button>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full h-90 md:h-110 rounded-2xl overflow-hidden border bg-muted"
                    >
                        <Image
                            src="/employer-dashboard.png"
                            alt="Employer Dashboard"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </motion.div>
                </div>

                {/* ================= JOB SEEKERS ================= */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Left Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full h-90 md:h-110 rounded-2xl overflow-hidden border bg-muted"
                    >
                        <Image
                            src="/resume-builder.png"
                            alt="Resume Builder"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-blue-500/10 text-blue-600 mb-4">
                            <User size={16} /> For Job Seekers
                        </span>

                        <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                            Build Your Resume. Get Matched. Land the Job.
                        </h3>

                        <p className="text-muted-foreground mb-6">
                            Create ATS-optimized resumes, match with jobs, track applications,
                            and prepare for interviews — all in one place.
                        </p>

                        <button className="inline-flex items-center gap-2  bg-linear-to-r from-indigo-600 to-green-500 text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition">
                            Build Your Resume <ArrowRight size={18} />
                        </button>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}