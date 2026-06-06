"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, ChevronDown } from "lucide-react";
import { NavDropdown } from "@/components/NavDropdown";
import { Briefcase, LayoutDashboard, Search, Shield, FileText, Brain, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Jobs", href: "/jobs" },
    { name: "Courses", href: "/courses" },
    { name: "About Us", href: "/about" },
];

export default function Navbar() {
    return (
        <header className="sticky top-4 z-50 w-full px-4">
            <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border bg-white shadow-sm px-7 py-3">

                {/*LOGO ONLY */}
                <Link href="/" className="flex items-center">
                    <Image
                        src="/logo.png"
                        alt="Career Pilot"
                        width={140}
                        height={56}
                        priority
                        className="object-contain"
                    />
                </Link>

                {/*CENTER NAV */}
                <nav className="hidden md:flex items-center gap-8 text-md font-medium text-gray-700">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="hover:text-[#2A65F5] transition"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <NavDropdown
                        label={
                            <div className="flex items-center gap-1">
                                Employers <ChevronDown className="h-4 w-4" />
                            </div>
                        }
                        items={[
                            {
                                title: "Post a Job",
                                description: "Create AI-optimized job listings",
                                icon: <Briefcase className="h-4 w-4 text-[#2A65F5]" />,
                            },
                            {
                                title: "Employer Dashboard",
                                description: "Manage candidates & hiring",
                                icon: <LayoutDashboard className="h-4 w-4 text-[#19D7B5]" />,
                            },
                        ]}
                    />

                    <NavDropdown
                        label={
                            <div className="flex items-center gap-1">
                                Job Seekers <ChevronDown className="h-4 w-4" />
                            </div>
                        }
                        items={[
                            {
                                title: "Job Seeker Dashboard",
                                description: "Access your career portal",
                                icon: <LayoutDashboard className="h-4 w-4 text-[#19D7B5]" />,
                                href: "/job-seeker/dashboard",
                            },
                            {
                                title: "Browse Jobs",
                                description: "Explore opportunities",
                                icon: <Search className="h-4 w-4 text-[#2A65F5]" />,
                                href: "/jobs",
                            },
                            {
                                title: "AI Resume Builder",
                                description: "Build ATS resumes",
                                icon: <FileText className="h-4 w-4 text-[#19D7B5]" />,
                            },
                            {
                                title: "AI Interview Prep",
                                description: "Practice with AI",
                                icon: <Brain className="h-4 w-4 text-purple-500" />,
                            },
                            {
                                title: "Career Advice",
                                description: "Expert guidance",
                                icon: <Lightbulb className="h-4 w-4 text-yellow-500" />,
                            },
                        ]}
                    />
                </nav>

                {/*RIGHT CTA */}
                <div className="flex items-center gap-4">

                    {/* Primary Gradient Button */}

                    <NavDropdown
                        trigger={
                            <Button
                                className="hidden cursor-pointer md:inline-flex items-center justify-center
    h-11 px-6 rounded-full text-white font-bold text-sm
    bg-linear-to-r from-[#2A65F5] to-[#19D7B5]
    hover:opacity-90 shadow-md"
                            >
                                Sign Up
                            </Button>
                        }
                        items={[
                            {
                                title: "Employers",
                                description: "Access your dashboard",
                                icon: <Briefcase className="h-4 w-4 text-[#2A65F5]" />,
                                href: "/signup?role=employer",
                            },
                            {
                                title: "Job Seekers",
                                description: "Access your dashboard",
                                icon: <Search className="h-4 w-4 text-[#19D7B5]" />,
                                href: "/signup?role=job-seeker",
                            },
                            {
                                title: "Admin",
                                description: "Admin panel access",
                                icon: <Shield className="h-4 w-4 text-orange-500" />,
                                href: "/signup?role=admin",
                            },
                        ]}
                    />

                    {/*Secondary Outline Button */}
                    <Button
                        render={<Link href="/login" />}
                        nativeButton={false}
                        variant="outline"
                        className="hidden cursor-pointer md:inline-flex items-center font-bold text-sm justify-center
        h-11 px-6 rounded-full 
        border-2 border-[#2A65F5] text-[#2A65F5]
        hover:bg-blue-50"
                    >
                        Login
                    </Button>

                    {/* MOBILE MENU */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>

                        <SheetContent side="left">
                            <div className="flex flex-col gap-6 mt-8 text-base font-medium">

                                {navLinks.map((link) => (
                                    <Link key={link.name} href={link.href}>
                                        {link.name}
                                    </Link>
                                ))}

                                <Link href="#">For Employers</Link>
                                <Link href="#">For Job Seekers</Link>
                                <Link href="/login">Login</Link>
                                <Link href="/signup">Sign Up</Link>

                                <Button className="mt-4 w-full h-11 bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white">
                                    Post Job
                                </Button>

                                <Button variant="outline" className="w-full h-11">
                                    Find Jobs
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}