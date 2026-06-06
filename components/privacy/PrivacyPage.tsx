import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Career Advance",
  description: "Privacy policy of Career Advance platform",
};

export default function PrivacyPage() {
  return (
    <div className="bg-linear-to-b from-blue-50 to-white min-h-screen">

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
          <span className="w-2 h-2 bg-green-600 rounded-full"></span>
          YOUR PRIVACY MATTERS
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Privacy <span className="bg-linear-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent">Policy</span>
        </h1>

        {/* Description */}
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          At CareerAdvance, we are committed to protecting your privacy. This policy explains
          how we collect, use, disclose, and safeguard your information.
        </p>

        {/* Last Updated */}
        <p className="mt-3 text-sm text-gray-400">
          Last updated: March 1, 2026
        </p>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {["PIPEDA Compliant", "GDPR Compliant", "SSL Encrypted"].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1 rounded-full border border-green-200 text-green-700 text-sm bg-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-8">

          <h2 className="text-sm font-semibold text-gray-500 mb-6 tracking-wide">
            QUICK NAVIGATION
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 text-gray-700 text-sm">

            {[
              "Information We Collect",
              "How We Use Your Information",
              "Disclosure of Your Information",
              "Security of Your Data",
              "Cookies & Tracking",
              "Your Data Protection Rights",
              "Data Retention",
              "Communications",
              "Changes to This Policy",
              "Contact Us",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 hover:text-blue-400 cursor-pointer transition min-w-0"
              >
                <span className="text-gray-400 shrink-0">›</span>

                <span className="truncate">
                  {item}
                </span>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}