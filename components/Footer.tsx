"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-700 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* Logo + Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Career Advance"
                width={100}
                height={100}
              />
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              Empowering careers through cutting-edge technology, intelligent
              job matching, and transformative learning experiences.
            </p>
          </div>

          {/* Job Seekers */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 relative inline-block">
              For Job Seekers
              <span className="block w-8 h-0.5 bg-blue-600 mt-1"></span>
            </h3>

            <ul className="space-y-2 text-sm">
              <li className="hover:text-green-700 cursor-pointer">Browse Jobs</li>
              <li className="hover:text-green-700 cursor-pointer">Create Profile</li>
              <li className="hover:text-green-700 cursor-pointer">Career Advice</li>
              <li className="hover:text-green-700 cursor-pointer">AI Tools</li>
            </ul>
          </div>

          {/* Employers */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 relative inline-block">
              For Employers
              <span className="block w-8 h-0.5 bg-blue-600 mt-1"></span>
            </h3>

            <ul className="space-y-2 text-sm">
              <li className="hover:text-green-700 cursor-pointer">Post a Job</li>
              <li className="hover:text-green-700 cursor-pointer">Browse Candidates</li>
              <li className="hover:text-green-700 cursor-pointer">AI Tools</li>
              <li className="hover:text-green-700 cursor-pointer">Dashboard</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 relative inline-block">
              Company
              <span className="block w-8 h-0.5 bg-blue-600 mt-1"></span>
            </h3>

            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-green-700 cursor-pointer">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-green-700 cursor-pointer">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-green-700 cursor-pointer">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-green-700">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8" />

        {/* Contact Row */}
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-full">
              <Mail className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <p className="text-gray-500 text-xs">Email</p>
              <p className="font-medium">info@careerpilot.com</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-full">
              <Phone className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <p className="text-gray-500 text-xs">Phone</p>
              <p className="font-medium">+91-7310639238</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-full">
              <MapPin className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <p className="text-gray-500 text-xs">Location</p>
              <p className="font-medium text-xs">
                F-257 Govind Nagar Mathura, Uttar Pradesh, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 mt-8 pt-4 text-sm text-gray-500">
          © 2026 Career Pilot Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}