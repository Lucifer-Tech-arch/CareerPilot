"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is CareerPilot?",
    answer:
      "CareerPilot is an AI-powered career and recruitment platform designed for both job seekers and employers. Job seekers can build ATS-optimized resumes, get AI-matched job recommendations, track applications, prepare for interviews, and plan career paths. Employers can post AI-optimized jobs, auto-screen candidates, schedule interviews via Google Meet, and manage their entire workforce with our integrated HRMS suite.",
  },
  {
    question: "How does CareerPilot's AI match jobs to candidates?",
    answer:
      "Our AI analyzes multiple dimensions — skills, experience, qualifications, career goals, location preferences, and salary expectations — to calculate a compatibility score for each job-candidate pair. Employers see applicants ranked by fit, while job seekers receive personalized recommendations with the highest match accuracy.",
  },
  {
    question: "Is it free to post jobs on CareerPilot?",
    answer:
      "Yes! Employers can post jobs for free on CareerAdvance. Our platform includes AI-powered job description generation, automated candidate screening, and a complete applicant tracking system — all available at no cost on our starter plan. Premium plans unlock advanced features like bulk posting, priority listing, and enhanced analytics..",
  },
  {
    question: "Can I track the status of my job applications?",
    answer:
      "Absolutely. Job seekers get a dedicated dashboard that tracks every application with real-time status updates. See exactly where you stand in the hiring pipeline — from 'Applied' to 'Shortlisted' to 'Interview Scheduled' to 'Offer' — with email and push notifications at every stage.",
  },
  {
    question: "Does CareerAdvance provide internship opportunities?",
    answer:
      "Yes. Students and freshers can find internships, co-op placements, and entry-level jobs tailored for early-career professionals. Our AI factors in educational background, coursework, and skill assessments to recommend the most relevant opportunities for career starters.",
  },
  {
    question: "How does the AI Resume Builder work?",
    answer:
      "Our AI Resume Builder generates professional, ATS-optimized resumes in minutes. Simply enter your experience and skills — the AI creates polished summaries, skill highlights, and achievement-focused bullet points. Choose from multiple modern templates, and download your resume in PDF format ready to submit.",
  },
  {
    question: "Is my data safe on CareerPilot?",
    answer:
      "Your privacy and data security are our top priority. All data is encrypted in transit and at rest. We follow PIPEDA and GDPR compliance standards. Your resume and personal information are only shared with employers when you explicitly apply to their jobs. You can delete your account and all associated data at any time.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-20 px-6 md:px-12 overflow-hidden bg-linear-to-b from-blue-50 via-indigo-50 to-blue-100">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-30 left-1/2 -translate-x-1/2 w-150 h-150 bg-blue-500/10 blur-3xl rounded-full" />
        <div className="absolute -bottom-25 -right-37.5 w-100 h-100 bg-indigo-500/10 blur-3xl rounded-full" />
      </div>
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-full bg-white text-green-600 font-bold mb-4">
          <MessageCircle size={16} />
          FAQs
        </span>

        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          Frequently Asked{" "}
          <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent">Questions</span>
        </h2>

        <p className="text-muted-foreground">
          Everything you need to know about CareerPilot — for job seekers and employers.
        </p>
      </div>

      {/* FAQ List */}
      <div className="max-w-5xl mx-auto space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = activeIndex === index;

          return (
            <div
              key={index}
              className={`rounded-2xl border transition-all duration-300 ${isOpen
                ? "bg-white backdrop-blur shadow-md border-primary/30"
                : "bg-card hover:shadow-sm"
                }`}
            >
              {/* Question */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex cursor-pointer items-center justify-between gap-4 p-5 text-left"
              >
                <div className="flex items-center gap-4">

                  {/* Icon */}
                  <div
                    className={`p-3 rounded-xl ${isOpen
                      ? "bg-linear-to-r from-indigo-600 to-green-500 text-white"
                      : "bg-muted text-primary"
                      }`}
                  >
                    <MessageCircle size={18} />
                  </div>

                  {/* Text */}
                  <span className="font-medium text-base">
                    {faq.question}
                  </span>
                </div>

                {/* Arrow */}
                <ChevronDown
                  className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "text-muted-foreground"
                    }`}
                />
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pl-17 text-sm text-muted-foreground">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}