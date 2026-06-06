"use client";

import * as React from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Item = {
  title: string;
  description: string;
  icon: React.ReactNode;
  href?: string;
};

export function NavDropdown({
  label,
  trigger,
  items,
}: {
  label?: React.ReactNode;
  trigger?: React.ReactElement;
  items: Item[];
}) {
  const isNativeButton = trigger != null;
  const triggerElement =
    trigger ?? (
      <span className="flex items-center gap-1 cursor-pointer hover:text-[#2A65F5]">
        {label}
      </span>
    );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={triggerElement}
        nativeButton={isNativeButton}
      />

      <DropdownMenuContent
        align="center"
        className="w-72 rounded-xl p-2 shadow-xl border bg-white animate-in fade-in-0 zoom-in-95"
      >
        {items.map((item, i) => (
          <DropdownMenuItem
            key={i}
            className="flex items-start gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50"
            render={
              item.href ? (
                <Link href={item.href} className="flex items-start gap-3 w-full" />
              ) : undefined
            }
          >
            <div className="p-2 rounded-md bg-gray-100">
              {item.icon}
            </div>

            <div>
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-xs text-gray-500">
                {item.description}
              </p>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}