"use client";

import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Building2,
    User,
    Headphones,
    Send
} from "lucide-react";

export default function ContactPage() {
    return (
        <section className="w-full min-h-screen bg-linear-to-b from-[#eef7f4] to-[#f8fbfa] py-20 px-6">
            <div className="max-w-6xl mx-auto text-center">

                {/* Top Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    GET IN TOUCH
                </div>

                {/* Heading */}
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                    We Would Love to{" "}
                    <span className="  bg-linear-to-r from-[#2A65F5] to-[#19D7B5] bg-clip-text text-transparent">Hear From You</span>
                </h1>

                {/* Subtitle */}
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
                    Whether you have a question about our platform, need technical support,
                    or want to explore partnership opportunities — our team is ready to help.
                </p>

                {/* Cards */}
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {/* Email */}
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
                        <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-lg bg-blue-100 mb-4">
                            <Mail className="text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 text-lg">Email Us</h3>
                        <p className="text-gray-600 mt-2 text-sm">
                            info@careerpilot.com
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                            We typically respond within 24 hours
                        </p>
                    </div>

                    {/* Call */}
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
                        <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-lg bg-blue-100 mb-4">
                            <Phone className="text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 text-lg">Call Us</h3>
                        <p className="text-gray-600 mt-2 text-sm">
                            +91-7310639238
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                            Mon–Fri, 9 AM – 5 PM EST
                        </p>
                    </div>

                    {/* Office */}
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
                        <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-lg bg-blue-100 mb-4">
                            <MapPin className="text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 text-lg">Our Office</h3>
                        <p className="text-gray-600 mt-2 text-sm">
                            Unit #27, 7025 Markham Road
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                            Markham, ON, L3S 0C2, Canada
                        </p>
                    </div>

                    {/* Hours */}
                    <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
                        <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-lg bg-blue-100 mb-4">
                            <Clock className="text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 text-lg">Business Hours</h3>
                        <p className="text-gray-600 mt-2 text-sm">
                            Monday – Friday
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                            9:00 AM – 5:00 PM EST
                        </p>
                    </div>

                </div>

                {/* Contact Form + Sidebar */}
                <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* FORM */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-8 text-left">
                        <h2 className="text-2xl font-semibold text-gray-900">
                            Send Us a Message
                        </h2>

                        <p className="text-gray-500 text-sm mt-2">
                            Fill out the form below and we will get back to you as soon as possible.
                        </p>

                        <form className="mt-8 space-y-6">

                            {/* Row 1 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Your full name"
                                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                    />
                                </div>

                            </div>

                            {/* Row 2 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        I am a...
                                    </label>
                                    <select
                                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                    >
                                        <option>Job Seeker</option>
                                        <option>Employer</option>
                                        <option>Partners / Vendors</option>
                                        <option>Others</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="How can we help?"
                                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                                    />
                                </div>

                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder="Tell us more about your inquiry..."
                                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 resize-none"
                                />
                            </div>

                            {/* Button */}
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    className="inline-flex cursor-pointer items-center gap-2 bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-green-700 transition"
                                >
                                    <Send className="w-4 h-4" />
                                    Send Message →
                                </button>
                            </div>

                        </form>
                    </div>

                    {/* SIDEBAR */}
                    <div className="space-y-6">

                        {/* Quick Help */}
                        <div className="bg-white rounded-2xl shadow-md p-6 text-left">
                            <h3 className="font-semibold text-gray-900 mb-5">
                                Quick Help
                            </h3>

                            <div className="space-y-5">

                                {/* Item 1 */}
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center">
                                        <Building2 className="text-blue-600 w-5 h-5" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            Employer Support
                                        </p>
                                        <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                                            Help with job posting, hiring, and HRMS
                                        </p>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center">
                                        <User className="text-blue-600 w-5 h-5" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            Job Seeker Support
                                        </p>
                                        <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                                            Resume, applications, and job matching
                                        </p>
                                    </div>
                                </div>

                                {/* Item 3 */}
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center">
                                        <Headphones className="text-blue-600 w-5 h-5" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            Technical Support
                                        </p>
                                        <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                                            Platform issues and account help
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Office Card */}
                        <div className="bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white rounded-2xl p-6 text-left">
                            <h3 className="font-semibold text-lg">
                                Visit Our Office
                            </h3>

                            <p className="text-sm text-green-100 mt-2 leading-relaxed">
                                Schedule an in-person meeting at our Markham, Ontario office.
                                Available by appointment only.
                            </p>

                            <div className="mt-5 space-y-3 text-sm">

                                {/* Address */}
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-green-200 shrink-0 mt-0.5" />
                                    <div>
                                        <p>Unit #27, 7025 Markham Road</p>
                                        <p className="text-green-200">
                                            Markham, ON, L3S 0C2
                                        </p>
                                    </div>
                                </div>

                                {/* Time */}
                                <div className="flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-green-200 shrink-0" />
                                    <p>Mon–Fri, 9 AM – 5 PM EST</p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                {/* MAP */}
                <div className="mt-20 text-left">
                    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                        <div className="p-6 border-b">
                            <h3 className="text-xl font-semibold flex items-center gap-2">
                                <MapPin className="text-green-600 w-5 h-5" />
                                Our Location
                            </h3>
                            <p className="text-sm text-gray-500">
                                Find us on the map
                            </p>
                        </div>

                        <iframe
                            src="https://www.google.com/maps?q=7025+Markham+Road,+Markham,+ON&output=embed"
                            width="100%"
                            height="400"
                            loading="lazy"
                            className="w-full border-0"
                        />
                    </div>
                </div>

            </div>

            {/* Reusable styles */}
            <style jsx>{`
        .input {
          @apply w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500;
        }
        .icon-box {
          @apply w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center;
        }
        .icon {
          @apply text-green-600 w-5 h-5;
        }
        .title {
          @apply text-sm font-medium text-gray-900;
        }
        .desc {
          @apply text-xs text-gray-500;
        }
      `}</style>
        </section>
    );
}