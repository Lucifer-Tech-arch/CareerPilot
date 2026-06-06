"use client";

import {
  ChevronDown,
  Lock,
  LogOut,
  Pencil,
  User,
} from "lucide-react";
import { MOCK_USER } from "../constants";

type ProfileDropdownProps = {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export function ProfileDropdown({
  open,
  onToggle,
  onClose,
}: ProfileDropdownProps) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-2 py-1.5 pl-1.5 transition hover:border-[#2A65F5]/30 hover:shadow-sm"
      >
        <div className="flex size-9 items-center justify-center rounded-full bg-linear-to-br from-[#2A65F5] to-[#19D7B5] text-xs font-bold text-white">
          {MOCK_USER.avatarInitials}
        </div>
        <div className="hidden text-left sm:block">
          <p className="text-sm font-semibold text-gray-900">
            {MOCK_USER.firstName}
          </p>
          <p className="text-xs text-gray-500">{MOCK_USER.role}</p>
        </div>
        <ChevronDown
          className={`size-4 text-gray-400 transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close profile menu"
            className="fixed inset-0 z-40"
            onClick={onClose}
          />
          <div className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl ring-1 ring-black/5">
            <div className="border-b border-gray-100 px-4 py-4">
              <p className="text-base font-bold text-gray-900">
                {MOCK_USER.fullName}
              </p>
              <p className="mt-0.5 text-sm text-gray-500">{MOCK_USER.email}</p>
              <span className="mt-2 inline-flex rounded-full bg-[#19D7B5]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#0d9488]">
                {MOCK_USER.role}
              </span>
            </div>

            <div className="p-2">
              <ProfileMenuItem
                icon={Pencil}
                iconBg="bg-emerald-50"
                iconColor="text-emerald-600"
                title="Quick Edit Profile"
                subtitle="Name, photo, details"
              />
              <ProfileMenuItem
                icon={Lock}
                iconBg="bg-orange-50"
                iconColor="text-orange-500"
                title="Change Password"
                subtitle="Update security"
              />
              <ProfileMenuItem
                icon={User}
                iconBg="bg-gray-100"
                iconColor="text-gray-600"
                title="Full Profile"
                subtitle="View all details"
              />
            </div>

            <div className="border-t border-gray-100 p-2">
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-red-50"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-red-50">
                  <LogOut className="size-4 text-red-500" />
                </span>
                <span className="text-sm font-semibold text-red-500">
                  Sign Out
                </span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ProfileMenuItem({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  subtitle,
}: {
  icon: typeof Pencil;
  iconBg: string;
  iconColor: string;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-gray-50"
    >
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-full ${iconBg}`}
      >
        <Icon className={`size-4 ${iconColor}`} />
      </span>
      <span>
        <span className="block text-sm font-semibold text-gray-900">{title}</span>
        <span className="block text-xs text-gray-500">{subtitle}</span>
      </span>
    </button>
  );
}
