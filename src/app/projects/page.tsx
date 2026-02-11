/// <reference types="../iconify" />
"use client";

import React from "react";

export default function ProjectsPage() {
  return (
    <div className="bg-white text-zinc-900 h-screen flex flex-col md:flex-row overflow-hidden antialiased selection:bg-indigo-100 selection:text-indigo-700">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-zinc-200 bg-zinc-50/50 flex flex-col flex-shrink-0">
        {/* Logo Area */}
        <div className="h-14 flex items-center px-4 border-b border-zinc-200/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white font-semibold tracking-tighter">
              PP
            </div>
            <span className="font-semibold text-sm tracking-tight text-zinc-900">
              Project Planner
            </span>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
          <a
            href="/"
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 hover:text-zinc-900 transition-colors group"
          >
            <iconify-icon
              icon="solar:widget-linear"
              width="18"
              height="18"
              strokeWidth="1.5"
              className="text-zinc-400 group-hover:text-zinc-900"
            ></iconify-icon>
            Dashboard
          </a>
          {/* Active State for Projects */}
          <a
            href="/projects"
            className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md transition-colors group"
          >
            <iconify-icon
              icon="solar:folder-with-files-linear"
              width="18"
              height="18"
              strokeWidth="1.5"
              className="text-zinc-900"
            ></iconify-icon>
            Projects
          </a>
          <a
            href="/tasks"
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 hover:text-zinc-900 transition-colors group"
          >
            <iconify-icon
              icon="solar:checklist-minimalistic-linear"
              width="18"
              height="18"
              strokeWidth="1.5"
              className="text-zinc-400 group-hover:text-zinc-900"
            ></iconify-icon>
            My Tasks
          </a>
          <a
            href="/reports"
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 hover:text-zinc-900 transition-colors group"
          >
            <iconify-icon
              icon="solar:chart-square-linear"
              width="18"
              height="18"
              strokeWidth="1.5"
              className="text-zinc-400 group-hover:text-zinc-900"
            ></iconify-icon>
            Reports
          </a>

          <div className="pt-4 pb-2 px-3 text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Favorites
          </div>

          <a
            href="/projects/saas-migration"
            className="flex items-center justify-between px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              SaaS Migration
            </div>
          </a>
          <a
            href="/projects/mobile-app"
            className="flex items-center justify-between px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Mobile App
            </div>
          </a>
          <a
            href="/projects/q3-design-sys"
            className="flex items-center justify-between px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              Q3 Design Sys
            </div>
          </a>

          <div className="pt-4 pb-2 px-3 text-xs font-medium text-zinc-400 uppercase tracking-wider">
            Team
          </div>
          <a
            href="/members"
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 hover:text-zinc-900 transition-colors group"
          >
            <iconify-icon
              icon="solar:users-group-rounded-linear"
              width="18"
              height="18"
              strokeWidth="1.5"
              className="text-zinc-400 group-hover:text-zinc-900"
            ></iconify-icon>
            Members
          </a>
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-zinc-200">
          <button className="flex items-center gap-3 w-full p-2 rounded-md hover:bg-zinc-100 transition-colors text-left">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-zinc-200 to-zinc-300 border border-white shadow-sm flex items-center justify-center text-xs font-medium text-zinc-600">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-900 truncate">John Doe</p>
              <p className="text-xs text-zinc-500 truncate">john@company.com</p>
            </div>
            <iconify-icon
              icon="solar:settings-linear"
              width="16"
              height="16"
              className="text-zinc-400"
            ></iconify-icon>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-white overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b border-zinc-200 flex items-center justify-between px-4 sm:px-6 bg-white z-10 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span>Workspace</span>
                <span className="text-zinc-300">/</span>
                <span>Projects</span>
              </div>
              <h1 className="text-sm font-semibold text-zinc-900 tracking-tight">
                Projects
              </h1>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex relative group">
              <iconify-icon
                icon="solar:magnifer-linear"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-zinc-600"
                width="16"
              ></iconify-icon>
              <input
                type="text"
                placeholder="Search..."
                className="h-8 pl-8 pr-3 text-sm bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 w-48 transition-all placeholder:text-zinc-400"
              />
            </div>

            <div className="h-4 w-px bg-zinc-200 mx-1 hidden sm:block"></div>

            <button className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50 relative">
              <iconify-icon icon="solar:bell-linear" width="18"></iconify-icon>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-zinc-50/30">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Page Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-medium text-zinc-900 tracking-tight">
                  All Projects
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  Manage and track all your projects
                </p>
              </div>
              <button className="bg-zinc-900 text-white text-xs font-medium px-3 py-1.5 rounded-md shadow-sm hover:bg-zinc-800 transition-colors flex items-center gap-1.5">
                <iconify-icon icon="solar:add-square-linear" width="14"></iconify-icon>
                New Project
              </button>
            </div>

            {/* Placeholder Content */}
            <div className="bg-white border border-zinc-200 rounded-xl p-8 shadow-sm">
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
                  <iconify-icon icon="solar:folder-with-files-linear" width="32" className="text-zinc-400"></iconify-icon>
                </div>
                <h3 className="text-sm font-medium text-zinc-900 mb-1">
                  Projects Page
                </h3>
                <p className="text-xs text-zinc-500 max-w-sm">
                  This page will display all projects with filtering and sorting capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
