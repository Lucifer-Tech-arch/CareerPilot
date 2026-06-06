import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type AuthFormHeaderProps = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  badge?: string;
};

export function AuthFormHeader({
  icon: Icon,
  title,
  subtitle,
  badge,
}: AuthFormHeaderProps) {
  return (
    <div className="space-y-4 text-center">
      {badge && (
        <span className="inline-flex items-center rounded-full border border-[#2A65F5]/20 bg-[#2A65F5]/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-[#2A65F5]">
          {badge}
        </span>
      )}

      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#2A65F5]/10 to-[#19D7B5]/10 shadow-inner ring-1 ring-[#2A65F5]/15">
        <Icon className="size-7 text-[#2A65F5]" strokeWidth={1.75} />
      </div>

      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          {title}
        </h1>
        <p className="text-sm leading-relaxed text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}
