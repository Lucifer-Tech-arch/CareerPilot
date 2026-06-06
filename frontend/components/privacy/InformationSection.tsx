import { Database } from "lucide-react";

export default function InformationSection() {
  return (
    <section className="py-16 px-4 ">
      <div className="max-w-6xl mx-auto">

        {/* MAIN CARD */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10">

          {/* HEADER */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#e6f4ee]">
              <Database className="w-5 h-5 text-[#2291c5]" />
            </div>
            <span className="text-xs font-semibold bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent tracking-wider uppercase">
              SECTION 01
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
            Information We Collect
          </h2>

          <p className="text-gray-600 max-w-3xl mb-10 leading-relaxed">
            We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website, or otherwise when you contact us.
          </p>

          {/* GRID */}
          <div className="grid md:grid-cols-3 gap-6">

            {/* PERSONAL DATA */}
            <div className="bg-[#eef2f1] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Personal Data
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  "Name, email address, phone number",
                  "Resume, work experience, educational background",
                  "Company name and details (for employers)",
                  "Job preferences, salary expectations, location preferences",
                  "Profile photos and company logos",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* USAGE DATA */}
            <div className="bg-[#eef2f1] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Usage Data
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  "IP address, browser type, device information",
                  "Pages visited, time spent on pages, navigation patterns",
                  "Job search queries and application history",
                  "Feature usage patterns (resume builder, job matching, etc.)",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* AI DATA */}
            <div className="bg-[#eef2f1] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                AI-Generated Data
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  "Resume scores and optimization suggestions",
                  "Job compatibility scores and matching results",
                  "Interview preparation data and performance metrics",
                  "Career path recommendations and skill gap analysis",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}