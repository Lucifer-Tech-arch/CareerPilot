"use client";

import React from "react";
import Link from "next/link";
import {
    Sparkles,
    Briefcase,
    BookOpen,
    FileText,
    Brain,
    Calendar,
    BarChart,
    ShieldCheck,
    Users,
} from "lucide-react";

const Hero = () => {
    const features = [
        { label: "AI Resume Builder", icon: FileText },
        { label: "Smart Job Matching", icon: Brain },
        { label: "AI Interviews", icon: Sparkles },
        { label: "AI Scheduling", icon: Calendar },
        { label: "Free Job Posting", icon: Briefcase },
        { label: "Hiring Analytics", icon: BarChart },
        { label: "AI Assessments", icon: ShieldCheck },
        { label: "Talent Matching", icon: Users },
    ];

    return (
        <section className="relative w-full overflow-hidden 
bg-linear-to-b from-blue-50 via-white to-white">

            {/* Background Blur */}
            <div className="absolute -top-30 left-1/2 -translate-x-1/2 w-162.5 h-162.5 bg-indigo-500/10 blur-[140px] rounded-full -z-10" />
            <div className="absolute -left-30 top-[30%] w-100 h-100 bg-green-400/10 blur-[120px] rounded-full -z-10" />
            <div className="absolute -right-30 top-[20%] w-100 h-100 bg-blue-400/10 blur-[120px] rounded-full -z-10" />

            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-16 text-center">

                {/* Badge */}
                <div className="flex justify-center">
                    <span className="flex items-center gap-2 px-4 py-2 text-sm rounded-full bg-green-100 text-green-700 border border-green-200">
                        <Sparkles className="w-4 h-4" />
                        AI-Powered Hiring Platform
                    </span>
                </div>

                {/* Heading */}
                <h1 className="mt-6 text-4xl md:text-6xl font-bold text-gray-900 leading-tight max-w-7xl mx-auto">
                    Transform Your <br />
                    Career Journey with{" "}
                    <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent">
                        AI
                    </span>
                </h1>

                {/* Subtext */}
                <p className="mt-6 text-lg text-gray-600 max-w-4xl mx-auto">
                    The smartest way to hire and get hired. AI-powered tools for{" "}
                    <span className="text-green-600 font-medium">employers</span> and{" "}
                    <span className="text-indigo-600 font-medium">job seekers</span>.
                </p>

                {/* Feature Pills */}
                <div className="flex flex-wrap justify-center gap-3 mt-8 max-w-5xl mx-auto">
                    {features.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <span
                                key={i}
                                className="flex items-center gap-2 px-4 py-2 text-sm rounded-full bg-gray-100 text-gray-700 border hover:bg-gray-200 transition"
                            >
                                <Icon className="w-4 h-4 text-indigo-500" />
                                {item.label}
                            </span>
                        );
                    })}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10">

                    {/* Primary */}
                    <Link
                        href="/jobs"
                        className="flex items-center gap-2 px-8 py-4 rounded-xl bg-linear-to-r from-indigo-600 to-green-500 text-white font-medium shadow-lg hover:opacity-90 transition"
                    >
                        <Briefcase className="w-5 h-5" />
                        Find Your Dream Job
                    </Link>

                    {/* Secondary */}
                    <Link
                        href="/post-job"
                        className="flex items-center gap-2 px-8 py-4 rounded-xl 
             border border-cyan-300 
             bg-linear-to-r from-cyan-50 to-blue-50 
             text-cyan-700 
             hover:from-cyan-100 hover:to-blue-100 
             transition shadow-sm hover:shadow-md"
                    >
                        <BookOpen className="w-5 h-5 text-cyan-600" />
                        Post Free Job
                    </Link>

                </div>

            </div>
        </section>
    );
};

export default Hero;