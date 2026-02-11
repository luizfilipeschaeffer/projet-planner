"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const mainNavLinks = [
  { href: "/", label: "Dashboard", icon: "solar:widget-linear" },
  { href: "/projects", label: "Projects", icon: "solar:folder-with-files-linear" },
  { href: "/tasks", label: "My Tasks", icon: "solar:checklist-minimalistic-linear" },
  { href: "/reports", label: "Reports", icon: "solar:chart-square-linear" },
];

const teamLinks = [
  { href: "/members", label: "Members", icon: "solar:users-group-rounded-linear" },
];

// Mock projects - depois virá do banco
const favoriteProjects = [
  { id: "1", name: "SaaS Migration", color: "bg-indigo-500" },
  { id: "2", name: "Mobile App", color: "bg-emerald-500" },
  { id: "3", name: "Q3 Design Sys", color: "bg-amber-500" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-zinc-200 bg-zinc-50/50 flex flex-col flex-shrink-0 h-full">
      {/* Logo Area */}
      <div className="h-14 flex items-center px-4 border-b border-zinc-200/50">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-semibold tracking-tighter">
            PP
          </div>
          <span className="font-semibold text-sm tracking-tight text-zinc-900">Project Planner</span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {/* Dashboard - Active State */}
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2.5 px-3 py-2 text-sm transition-colors group",
            pathname === "/"
              ? "font-medium text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
          )}
        >
          <iconify-icon
            icon={pathname === "/" ? "solar:widget-linear" : "solar:widget-linear"}
            width="18"
            height="18"
            stroke-width="1.5"
            className={pathname === "/" ? "text-zinc-900" : "text-zinc-400 group-hover:text-zinc-900"}
          />
          Dashboard
        </Link>

        {/* Projects */}
        <Link
          href="/projects"
          className={cn(
            "flex items-center gap-2.5 px-3 py-2 text-sm transition-colors group",
            pathname === "/projects" || pathname.startsWith("/projects/")
              ? "font-medium text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
          )}
        >
          <iconify-icon
            icon="solar:folder-with-files-linear"
            width="18"
            height="18"
            stroke-width="1.5"
            className={pathname === "/projects" || pathname.startsWith("/projects/") ? "text-zinc-900" : "text-zinc-400 group-hover:text-zinc-900"}
          />
          Projects
        </Link>

        {/* My Tasks */}
        <Link
          href="/tasks"
          className={cn(
            "flex items-center gap-2.5 px-3 py-2 text-sm transition-colors group",
            pathname === "/tasks"
              ? "font-medium text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
          )}
        >
          <iconify-icon
            icon="solar:checklist-minimalistic-linear"
            width="18"
            height="18"
            stroke-width="1.5"
            className={pathname === "/tasks" ? "text-zinc-900" : "text-zinc-400 group-hover:text-zinc-900"}
          />
          My Tasks
        </Link>

        {/* Reports */}
        <Link
          href="/reports"
          className={cn(
            "flex items-center gap-2.5 px-3 py-2 text-sm transition-colors group",
            pathname === "/reports"
              ? "font-medium text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
          )}
        >
          <iconify-icon
            icon="solar:chart-square-linear"
            width="18"
            height="18"
            stroke-width="1.5"
            className={pathname === "/reports" ? "text-zinc-900" : "text-zinc-400 group-hover:text-zinc-900"}
          />
          Reports
        </Link>

        {/* Favorites Section */}
        <div className="pt-4 pb-2 px-3 text-xs font-medium text-zinc-400 uppercase tracking-wider">
          Favorites
        </div>

        {/* Favorite Projects */}
        {favoriteProjects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className={cn(
              "flex items-center justify-between px-3 py-2 text-sm transition-colors group",
              pathname === `/projects/${project.id}`
                ? "text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md"
                : "text-zinc-600 hover:bg-zinc-100"
            )}
          >
            <div className="flex items-center gap-2.5">
              <span className={cn("w-2 h-2 rounded-full", project.color)}></span>
              {project.name}
            </div>
          </Link>
        ))}

        {/* Team Section */}
        <div className="pt-4 pb-2 px-3 text-xs font-medium text-zinc-400 uppercase tracking-wider">
          Team
        </div>

        {/* Members */}
        <Link
          href="/members"
          className={cn(
            "flex items-center gap-2.5 px-3 py-2 text-sm transition-colors group",
            pathname === "/members"
              ? "font-medium text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
          )}
        >
          <iconify-icon
            icon="solar:users-group-rounded-linear"
            width="18"
            height="18"
            stroke-width="1.5"
            className={pathname === "/members" ? "text-zinc-900" : "text-zinc-400 group-hover:text-zinc-900"}
          />
          Members
        </Link>
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-zinc-200">
        <Link href="/profile" className="flex items-center gap-3 w-full p-2 rounded-md hover:bg-zinc-100 transition-colors text-left">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-zinc-200 to-zinc-300 border border-white shadow-sm flex items-center justify-center text-xs font-medium text-zinc-600">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-900 truncate">John Doe</p>
            <p className="text-xs text-zinc-500 truncate">john@company.com</p>
          </div>
          <iconify-icon icon="solar:settings-linear" width="16" height="16" className="text-zinc-400" />
        </Link>
      </div>
    </aside>
  );
}
