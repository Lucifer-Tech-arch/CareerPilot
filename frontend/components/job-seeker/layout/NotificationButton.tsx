"use client";

import { Bell } from "lucide-react";

type NotificationButtonProps = {
  count?: number;
};

export function NotificationButton({ count = 3 }: NotificationButtonProps) {
  return (
    <button
      type="button"
      aria-label="Notifications"
      className="relative flex size-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:border-[#2A65F5]/30 hover:text-[#2A65F5]"
    >
      <Bell className="size-[18px]" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}
