"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const sidebarLinks = [
  { href: "/", label: "Dashboard", icon: "solar:widget-linear" },
  { href: "/projects", label: "Projects", icon: "solar:folder-with-files-linear" },
  { href: "/settings", label: "Settings", icon: "solar:settings-linear" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-zinc-200 bg-zinc-50/50 transition-all duration-200",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-14 items-center border-b border-zinc-200 px-4">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2 font-semibold text-zinc-900">
            <iconify-icon icon="solar:folder-with-files-linear" className="h-6 w-6" />
            <span>ProjectPlanner</span>
          </Link>
        )}
        {collapsed && (
          <Link href="/" className="flex items-center justify-center w-full">
            <iconify-icon icon="solar:folder-with-files-linear" className="h-6 w-6 text-zinc-600" />
          </Link>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all",
                isActive
                  ? "bg-zinc-100 text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900",
                collapsed && "justify-center"
              )}
            >
              <iconify-icon icon={link.icon} className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-200 p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-100 hover:text-zinc-900",
            collapsed && "justify-center"
          )}
        >
          <iconify-icon 
            icon={collapsed ? "solar:chevron-right-linear" : "solar:chevron-left-linear"} 
            className="h-4 w-4" 
          />
          {!collapsed && <span className="text-xs">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

export function Header() {
  return (
    <header className="flex h-14 items-center gap-4 border-b border-zinc-200 bg-white px-6">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-full max-w-md group">
          <iconify-icon 
            icon="solar:magnifer-linear" 
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-zinc-600" 
            width={16} 
          />
          <input
            type="search"
            placeholder="Search projects, tasks..."
            className="h-8 w-full rounded-md border border-zinc-200 bg-zinc-50 pl-8 pr-4 text-sm text-zinc-900 transition-all placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-1.5 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-md transition-colors">
          <iconify-icon icon="solar:bell-linear" width={20} />
        </button>
        <div className="h-7 w-7 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center">
          <iconify-icon icon="solar:user-linear" className="text-zinc-600" width={16} />
        </div>
      </div>
    </header>
  );
}
