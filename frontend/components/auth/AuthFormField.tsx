import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type AuthFormFieldProps = {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
  icon?: LucideIcon;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
};

export function AuthFormField({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  hint,
  icon: Icon,
  className,
  value,
  onChange,
}: AuthFormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange ? (event) => onChange(event.target.value) : undefined}
          className={cn(
            "w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400",
            "focus:border-[#2A65F5] focus:bg-white focus:ring-2 focus:ring-[#2A65F5]/15",
            Icon ? "pl-11 pr-4" : "px-4"
          )}
        />
      </div>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
}
