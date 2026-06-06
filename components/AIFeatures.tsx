"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Sparkles,
    FileText,
    Target,
    Star,
    MessageSquare,
    TrendingUp,
    Search,
    FilePlus,
    DollarSign,
    SparklesIcon,
    BarChart3,
    CheckCircle,
} from "lucide-react";

const jobSeekerFeatures = [
    {
        icon: FileText,
        title: "AI Resume Builder",
        tag: "Popular",
        desc: "Create ATS-optimized resumes in seconds. AI generates professional summaries, enhances experience descriptions, and ensures your resume passes automated screening.",
        points: ["ATS optimization", "Smart summaries", "One-click generation"],
    },
    {
        icon: Target,
        title: "Smart Job Matching",
        tag: undefined,
        desc: "Our GPT-4o powered matching engine analyzes your skills, experience, and preferences to surface the most relevant jobs tailored to your profile.",
        points: ["GPT-powered", "Skills analysis", "Cultural fit scoring"],
    },
    {
        icon: MessageSquare,
        title: "AI Interview Trainer",
        tag: "New",
        desc: "Practice real interviews with AI before the big day. Get per-answer scoring, model answer hints, and a detailed 6-category scorecard — all powered by GPT-4o.",
        points: ["Live AI interviewer", "Answer scoring", "Detailed scorecard"],
    },
    {
        icon: TrendingUp,
        title: "Career Path Planning",
        tag: undefined,
        desc: "Receive AI-generated career roadmaps with skills gap analysis, learning recommendations, and timeline estimates to reach your dream role.",
        points: ["Skill gap analysis", "Learning paths", "Timeline estimates"],
    },
];

const employerFeatures = [
    {
        icon: Search,
        title: "AI Candidate Sourcing",
        tag: undefined,
        desc: "Find perfect candidates automatically with intelligent matching, compatibility scoring, and cultural fit analysis powered by advanced AI.",
        points: ["Intelligent matching", "Compatibility scoring", "Cultural fit"],
    },
    {
        icon: FilePlus,
        title: "AI Job Description Generator",
        tag: undefined,
        desc: "Generate compelling, industry-optimized job descriptions in seconds. AI analyzes your requirements and creates postings that attract top talent.",
        points: ["One-click generation", "Industry optimization", "ATS-friendly"],
    },
    {
        icon: DollarSign,
        title: "Smart Salary Intelligence",
        tag: undefined,
        desc: "Get market-based salary recommendations with factor analysis, regional benchmarks, and negotiation insights to stay competitive.",
        points: ["Market benchmarks", "Factor analysis", "Negotiation insights"],
    },
    {
        icon: BarChart3,
        title: "AI Hiring Analytics",
        tag: undefined,
        desc: "Track hiring performance, calculate ROI, and get predictive insights with AI-powered analytics to optimize your entire recruitment pipeline.",
        points: ["Predictive insights", "ROI tracking", "Pipeline optimization"],
    },
];

export default function AIFeatures() {
    const [activeTab, setActiveTab] = useState<"job" | "employer">("job");

    const features =
        activeTab === "job" ? jobSeekerFeatures : employerFeatures;

    return (
        <section className="relative overflow-hidden py-20 px-6 md:px-12 bg-linear-to-b from-blue-50 via-white to-white">
            {/* Background Blur */}
            <div className="absolute -top-30 left-1/2 -translate-x-1/2 w-162.5 h-162.5 bg-indigo-500/10 blur-[140px] rounded-full -z-10" />
            <div className="absolute -left-30 top-[30%] w-100 h-100 bg-green-400/10 blur-[120px] rounded-full -z-10" />
            <div className="absolute -right-30 top-[20%] w-100 h-100 bg-blue-400/10 blur-[120px] rounded-full -z-10" />
            {/* Heading */}
            <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="inline-flex items-center gap-2 px-4 py-2 mb-7 text-sm rounded-full bg-green-100 text-green-700 border border-green-200">
                    <Sparkles className="w-4 h-4" />
                    Powered By AI
                </span>

                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    AI Features That Transform{" "}
                    <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent">
                        Hiring & Career Growth
                    </span>
                </h2>

                <p className="text-muted-foreground">
                    Our AI-powered tools help job seekers and employers gain a competitive edge —
                    from resume building to intelligent hiring.
                </p>
            </div>

            {/* Toggle */}
            <div className="flex justify-center mb-12">
                <div className="flex bg-white shadow-xl p-1 rounded-full">
                    <button
                        onClick={() => setActiveTab("job")}
                        className={`px-7 py-3 rounded-full cursor-pointer text-sm font-medium transition ${activeTab === "job"
                            ? " bg-linear-to-r from-blue-500 via-cyan-500 to-green-500 text-white"
                            : "text-black bg-white"
                            }`}
                    >
                        For Job Seekers
                    </button>

                    <button
                        onClick={() => setActiveTab("employer")}
                        className={`px-7 py-3 rounded-full cursor-pointer text-sm font-medium transition ${activeTab === "employer"
                            ? " bg-linear-to-r from-blue-500 via-cyan-500 to-green-500 text-white"
                            : "text-black bg-white"
                            }`}
                    >
                        For Employers
                    </button>
                </div>
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-2 gap-6 max-w-6xl  mx-auto">
                {features.map((feature, index) => {
                    const Icon = feature.icon;

                    return (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 rounded-2xl border bg-white/80 backdrop-blur-sm shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="flex items-start gap-4 mb-4">

                                {/* Icon */}
                                <div className="p-3 rounded-xl bg-linear-to-br from-blue-500 via-cyan-500 to-green-500 text-white shadow-sm shrink-0">
                                    <Icon size={20} />
                                </div>

                                {/* Title + Desc */}
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h3 className="font-semibold text-lg leading-tight">
                                            {feature.title}
                                        </h3>

                                        {/* Tag */}
                                        {feature.tag === "Popular" && (
                                            <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-600">
                                                <Star size={12} className="fill-orange-500 text-orange-500" />
                                                Popular
                                            </span>
                                        )}

                                        {feature.tag === "New" && (
                                            <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-600">
                                                <SparklesIcon size={12} className="text-purple-500" />
                                                New
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-md mt-3 text-muted-foreground">
                                        {feature.desc}
                                    </p>
                                    <ul className="space-y-2 mt-5">
                                        {feature.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-center gap-2 text-md text-muted-foreground"
                                            >
                                                <CheckCircle size={16} className="text-green-500" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                           
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}