"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";
import { OTP_LENGTH } from "./otp-types";

type OtpInputProps = {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
  autoFocus?: boolean;
};

export function OtpInput({
  length = OTP_LENGTH,
  value,
  onChange,
  disabled = false,
  error = false,
  autoFocus = true,
}: OtpInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const digits = value.padEnd(length, " ").slice(0, length).split("");

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const updateValue = useCallback(
    (nextDigits: string[]) => {
      onChange(nextDigits.join("").replace(/\s/g, "").slice(0, length));
    },
    [length, onChange]
  );

  const focusIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(index, length - 1));
    setActiveIndex(clamped);
    inputRefs.current[clamped]?.focus();
  };

  const handleChange = (index: number, char: string) => {
    if (!/^\d?$/.test(char)) return;

    const next = [...digits.map((d) => (d === " " ? "" : d))];
    next[index] = char;
    updateValue(next);

    if (char && index < length - 1) {
      focusIndex(index + 1);
    }
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...digits.map((d) => (d === " " ? "" : d))];

      if (next[index]) {
        next[index] = "";
        updateValue(next);
      } else if (index > 0) {
        next[index - 1] = "";
        updateValue(next);
        focusIndex(index - 1);
      }
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusIndex(index - 1);
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusIndex(index + 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    if (!pasted) return;

    onChange(pasted);
    focusIndex(Math.min(pasted.length, length - 1));
  };

  return (
    <div className="flex justify-center gap-2 sm:gap-2.5">
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          disabled={disabled}
          value={digits[index] === " " ? "" : digits[index]}
          aria-label={`Digit ${index + 1} of ${length}`}
          onFocus={() => setActiveIndex(index)}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          className={cn(
            "size-11 rounded-xl border-2 bg-gray-50/80 text-center text-lg font-bold text-gray-900 outline-none transition sm:size-12 sm:text-xl",
            "focus:border-[#2A65F5] focus:bg-white focus:ring-4 focus:ring-[#2A65F5]/15",
            error
              ? "border-red-300 bg-red-50/50 focus:border-red-400 focus:ring-red-100"
              : "border-gray-200",
            activeIndex === index && !error && "border-[#2A65F5]/50 bg-white",
            disabled && "cursor-not-allowed opacity-60"
          )}
        />
      ))}
    </div>
  );
}
