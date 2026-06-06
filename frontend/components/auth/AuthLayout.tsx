import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ShieldCheck, Sparkles, Users } from "lucide-react";

type AuthLayoutProps = {
  children: ReactNode;
  maxWidth?: "md" | "lg";
};

const trustItems = [
  { icon: ShieldCheck, text: "Secure & encrypted" },
  { icon: Users, text: "10K+ professionals" },
  { icon: Sparkles, text: "AI-powered platform" },
];

export function AuthLayout({ children, maxWidth = "md" }: AuthLayoutProps) {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-10 md:py-14">
      {/* Auth page background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#eef3fc]">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-[#eef3fc] to-cyan-50" />
        <div className="absolute -top-24 -left-24 size-80 rounded-full bg-[#2A65F5]/15 blur-3xl" />
        <div className="absolute top-1/3 -right-20 size-72 rounded-full bg-[#19D7B5]/15 blur-3xl" />
        <div className="absolute -bottom-16 left-1/3 size-64 rounded-full bg-indigo-300/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgb(42 101 245 / 0.08) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div
        className={cn(
          "relative w-full",
          maxWidth === "lg" ? "max-w-[500px]" : "max-w-[440px]"
        )}
      >
        <div className="mb-7 flex justify-center">
          <Link
            href="/"
            className="rounded-2xl bg-white/70 px-5 py-2.5 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition hover:shadow-md"
          >
            <Image
              src="/logo.png"
              alt="Career Pilot"
              width={130}
              height={52}
              className="object-contain"
              priority
            />
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-[0_24px_64px_-20px_rgba(42,101,245,0.22)] ring-1 ring-gray-100/80 backdrop-blur-xl">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#2A65F5] via-[#3b7cf7] to-[#19D7B5]" />

          <div className="px-7 py-9 md:px-9 md:py-10">{children}</div>

          <div className="border-t border-gray-100 bg-linear-to-r from-gray-50/80 to-blue-50/40 px-6 py-4">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {trustItems.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-1.5 text-[0.65rem] font-medium text-gray-500"
                >
                  <Icon className="size-3.5 text-[#19D7B5]" />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
