"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Bot,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck,
  FilePlus,
  FileText,
  Folder,
  Headphones,
  Heart,
  LayoutDashboard,
  ListChecks,
  Lock,
  LogOut,
  Map,
  MessageSquare,
  Plus,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Video,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  jobSeekerNavItems,
  MOCK_USER,
  SIDEBAR_WIDTH_COLLAPSED,
  SIDEBAR_WIDTH_EXPANDED,
} from "../constants";
import type { JobSeekerNavItem } from "../types";

const iconMap = {
  "layout-dashboard": LayoutDashboard,
  user: User,
  "file-text": FileText,
  "file-plus": FilePlus,
  "file-check": FileCheck,
  sparkles: Sparkles,
  bot: Bot,
  map: Map,
  compass: Compass,
  plus: Plus,
  folder: Folder,
  "trending-up": TrendingUp,
  zap: Zap,
  award: Award,
  "list-checks": ListChecks,
  "book-open": BookOpen,
  target: Target,
  heart: Heart,
  briefcase: Briefcase,
  "message-square": MessageSquare,
  video: Video,
  headphones: Headphones,
  lock: Lock,
};

type JobSeekerSidebarProps = {
  mobile?: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
};

function NavLink({
  item,
  pathname,
  collapsed,
  expanded,
  onToggleExpand,
  onNavigate,
}: {
  item: JobSeekerNavItem;
  pathname: string;
  collapsed: boolean;
  expanded: boolean;
  onToggleExpand: () => void;
  onNavigate?: () => void;
}) {
  const Icon = iconMap[item.icon as keyof typeof iconMap] ?? LayoutDashboard;
  const hasChildren = item.children && item.children.length > 0;
  const childActive = item.children?.some(
    (child) =>
      pathname === child.href ||
      (child.href !== "/job-seeker/career-roadmap" &&
        pathname.startsWith(child.href))
  );
  const isActive =
    pathname === item.href ||
    (item.href !== "/job-seeker/dashboard" &&
      !hasChildren &&
      pathname.startsWith(item.href)) ||
    Boolean(childActive);

  const linkClasses = cn(
    "group flex items-center rounded-xl text-sm font-medium transition-all",
    collapsed ? "justify-center px-2 py-2.5" : "gap-3 px-3 py-2.5",
    isActive
      ? "bg-[#EFF6FF] text-[#2A65F5] shadow-sm ring-1 ring-[#2A65F5]/10"
      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
  );

  const iconClasses = cn(
    "size-[18px] shrink-0",
    isActive ? "text-[#2A65F5]" : "text-gray-400 group-hover:text-[#2A65F5]"
  );

  if (hasChildren && !collapsed) {
    return (
      <div>
        <button
          type="button"
          onClick={onToggleExpand}
          className={cn(linkClasses, "w-full")}
        >
          <Icon className={iconClasses} />
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronDown
            className={cn(
              "size-4 text-gray-400 transition",
              expanded && "rotate-180"
            )}
          />
        </button>

        {expanded && (
          <div className="relative ml-5 mt-1 space-y-0.5 border-l-2 border-[#19D7B5]/30 pl-3">
            {item.children?.map((child) => {
              const ChildIcon =
                iconMap[(child.icon ?? item.icon) as keyof typeof iconMap] ??
                Icon;
              const isChildActive =
                pathname === child.href ||
                (child.href !== "/job-seeker/career-roadmap" &&
                  pathname.startsWith(child.href));

              return (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={onNavigate}
                  title={child.label}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition",
                    isChildActive
                      ? "bg-[#EFF6FF] text-[#2A65F5]"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                  )}
                >
                  <ChildIcon className="size-3.5 shrink-0" />
                  {child.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      className={linkClasses}
    >
      <Icon className={iconClasses} />
      {!collapsed && <span className="flex-1">{item.label}</span>}
    </Link>
  );
}

export function JobSeekerSidebar({
  mobile = false,
  collapsed = false,
  onToggleCollapse,
  onNavigate,
}: JobSeekerSidebarProps) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    {}
  );

  useEffect(() => {
    jobSeekerNavItems.forEach((item) => {
      if (!item.children?.length) return;
      const isGroupActive = item.children.some(
        (child) =>
          pathname === child.href ||
          (child.href !== "/job-seeker/career-roadmap" &&
            pathname.startsWith(child.href))
      );
      if (isGroupActive) {
        setExpandedGroups((prev) => ({ ...prev, [item.href]: true }));
      }
    });
  }, [pathname]);

  const toggleGroup = (href: string) => {
    setExpandedGroups((prev) => ({ ...prev, [href]: !prev[href] }));
  };

  const width = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED;

  return (
    <aside
      style={{ width: mobile ? "100%" : width }}
      className={cn(
        "relative flex h-full flex-col overflow-visible border-r border-gray-200 bg-white text-gray-900 shadow-sm transition-[width] duration-300",
        !mobile && "fixed left-0 top-0 z-50 h-screen"
      )}
    >
      <div
        className={cn(
          "border-b border-gray-100",
          collapsed ? "px-2 py-3" : "px-4 py-3"
        )}
      >
        <Link
          href="/"
          className={cn(
            "flex items-center",
            collapsed ? "justify-center" : "block"
          )}
          onClick={onNavigate}
        >
          <Image
            src="/logo.png"
            alt="Career Pilot"
            width={110}
            height={36}
            priority
            className={cn(
              "object-contain object-left",
              collapsed ? "h-7 w-7" : "h-9 w-[110px] max-w-full"
            )}
          />
        </Link>
        {!collapsed && (
          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#19D7B5]">
            Smarter with AI
          </p>
        )}
      </div>

      <div className="relative min-h-0 flex-1">
        {!mobile && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute right-0 top-0 z-[100] flex size-5 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linear-to-b from-[#2A65F5] to-[#19D7B5] text-white shadow-md shadow-[#2A65F5]/30 transition hover:opacity-90"
          >
            {collapsed ? (
              <ChevronRight className="size-3" />
            ) : (
              <ChevronLeft className="size-3" />
            )}
          </button>
        )}

        <div className="h-full overflow-hidden">
          <nav
            id="job-seeker-sidebar-nav"
            className="h-full space-y-1 overflow-y-auto overflow-x-hidden px-3 py-4 pr-2"
          >
            {jobSeekerNavItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                pathname={pathname}
                collapsed={collapsed}
                expanded={Boolean(expandedGroups[item.href])}
                onToggleExpand={() => toggleGroup(item.href)}
                onNavigate={onNavigate}
              />
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-gray-100 p-3">
        <div
          className={cn(
            "mb-2 flex items-center rounded-xl bg-gray-50 px-2.5 py-2.5",
            collapsed ? "justify-center" : "gap-3"
          )}
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#2A65F5] to-[#19D7B5] text-xs font-bold text-white">
            {MOCK_USER.avatarInitials}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">
                {MOCK_USER.fullName}
              </p>
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                {MOCK_USER.role}
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          title={collapsed ? "Sign Out" : undefined}
          className={cn(
            "flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50",
            collapsed ? "justify-center" : "gap-2"
          )}
        >
          <LogOut className="size-4 shrink-0" />
          {!collapsed && "Sign Out"}
        </button>
      </div>
    </aside>
  );
}
