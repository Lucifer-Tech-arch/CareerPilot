import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-full flex-col">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 h-105 w-full bg-linear-to-b from-blue-100/70 via-cyan-100/40 to-transparent" />
        <div className="absolute -top-30 left-1/2 h-125 w-225 -translate-x-1/2 rounded-full bg-linear-to-r from-blue-200/40 via-cyan-200/40 to-indigo-200/40 blur-[120px]" />
      </div>

      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
