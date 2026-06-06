import { cn } from "@/lib/utils";

type ProfileFormFieldProps = {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function ProfileFormField({
  label,
  required,
  className,
  children,
}: ProfileFormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="text-sm font-semibold text-gray-800">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      {children}
    </div>
  );
}

export const profileInputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#2A65F5] focus:ring-2 focus:ring-[#2A65F5]/15";

export const profileTextareaClass =
  "w-full min-h-[120px] resize-y rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#2A65F5] focus:ring-2 focus:ring-[#2A65F5]/15";
