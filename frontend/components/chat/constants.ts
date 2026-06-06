import type { QuickPrompt } from "./types";

export const CHAT_BRAND = {
  name: "CareerPilot AI",
  tagline: "Your intelligent career assistant",
  status: "Online",
  footer: "Powered by CareerPilot AI · GPT-4o",
} as const;

export const WELCOME_MESSAGE = `👋 Hello! I'm **CareerPilot AI** — your intelligent career assistant.

I can help you with:

• 🔍 Job search strategies
• 📝 Resume building tips
• 🎯 Interview preparation
• 📈 Career growth advice
• 💰 Salary insights
• 🏢 Employer hiring tips`;

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: "jobs",
    label: "Job search",
    emoji: "🔍",
    message: "What are the best job search strategies for tech roles?",
  },
  {
    id: "resume",
    label: "Resume tips",
    emoji: "📝",
    message: "How can I improve my resume for ATS screening?",
  },
  {
    id: "interview",
    label: "Interview prep",
    emoji: "🎯",
    message: "How should I prepare for a behavioral interview?",
  },
  {
    id: "career",
    label: "Career growth",
    emoji: "📈",
    message: "What skills should I focus on for career advancement?",
  },
  {
    id: "salary",
    label: "Salary insights",
    emoji: "💰",
    message: "How do I research fair salary for my role and location?",
  },
  {
    id: "hiring",
    label: "Hiring tips",
    emoji: "🏢",
    message: "What makes a great job description for employers?",
  },
];

export const MOCK_REPLIES: Record<string, string> = {
  jobs: "Start by defining your target role and tailoring your profile keywords. Use filters strategically, set job alerts, and prioritize quality applications over volume. CareerPilot can help you surface roles that match your skills and experience.",
  resume: "Keep your resume ATS-friendly: use clear section headings, mirror keywords from the job description, quantify achievements, and limit design elements that parsers struggle with. A strong summary and skills section upfront makes a big difference.",
  interview: "Use the STAR method (Situation, Task, Action, Result) for behavioral questions. Research the company, prepare 3–5 stories from your experience, and practice aloud. Mock interviews with structured feedback are one of the fastest ways to improve.",
  career: "Identify gaps between your current role and your target role, then build a 6–12 month learning plan. Focus on high-impact skills: communication, domain expertise, and tools your industry expects. Certifications and portfolio projects both signal growth.",
  salary: "Compare multiple sources: job boards, salary reports, and peer networks. Factor in location, company size, and total compensation (base, bonus, equity, benefits). Always anchor negotiations with data and your demonstrated impact.",
  hiring: "Lead with role impact and growth opportunities. Use inclusive language, separate must-have vs nice-to-have requirements, and keep descriptions scannable. Clear expectations attract stronger candidates and reduce mismatched applications.",
  default:
    "Thanks for reaching out! I'm here to help with job search, resumes, interviews, career planning, salary research, and hiring best practices. Pick a suggestion below or ask anything about your career journey.",
};

export function getMockReply(input: string): string {
  const lower = input.toLowerCase();

  if (lower.includes("job") || lower.includes("search") || lower.includes("apply")) {
    return MOCK_REPLIES.jobs;
  }
  if (lower.includes("resume") || lower.includes("cv") || lower.includes("ats")) {
    return MOCK_REPLIES.resume;
  }
  if (lower.includes("interview") || lower.includes("star")) {
    return MOCK_REPLIES.interview;
  }
  if (lower.includes("career") || lower.includes("growth") || lower.includes("skill")) {
    return MOCK_REPLIES.career;
  }
  if (lower.includes("salary") || lower.includes("pay") || lower.includes("compensation")) {
    return MOCK_REPLIES.salary;
  }
  if (lower.includes("hiring") || lower.includes("employer") || lower.includes("job description")) {
    return MOCK_REPLIES.hiring;
  }

  return MOCK_REPLIES.default;
}
