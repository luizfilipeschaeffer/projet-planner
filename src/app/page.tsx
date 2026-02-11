/// <reference types="../iconify" />
"use client";

import React from "react";

export {};

export default function Dashboard() {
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
          {/* Active State for Dashboard */}
          <a
            href="#"
            className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-zinc-900 bg-white border border-zinc-200 shadow-sm rounded-md transition-colors group"
          >
            <iconify-icon
              icon="solar:widget-linear"
              width="18"
              height="18"
              strokeWidth="1.5"
              className="text-zinc-900"
            ></iconify-icon>
            Dashboard
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 hover:text-zinc-900 transition-colors group"
          >
            <iconify-icon
              icon="solar:folder-with-files-linear"
              width="18"
              height="18"
              strokeWidth="1.5"
              className="text-zinc-400 group-hover:text-zinc-900"
            ></iconify-icon>
            Projects
          </a>
          <a
            href="#"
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
            href="#"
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
            href="#"
            className="flex items-center justify-between px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              SaaS Migration
            </div>
          </a>
          <a
            href="#"
            className="flex items-center justify-between px-3 py-2 text-sm text-zinc-600 rounded-md hover:bg-zinc-100 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Mobile App
            </div>
          </a>
          <a
            href="#"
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
            href="#"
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
                <span>Overview</span>
              </div>
              <h1 className="text-sm font-semibold text-zinc-900 tracking-tight">
                Dashboard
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

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-zinc-50/30">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Welcome Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-medium text-zinc-900 tracking-tight">
                  Welcome back, John
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  Here&apos;s what&apos;s happening in your workspace today.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500 mr-2">Last synced: 2m ago</span>
                <button className="bg-white border border-zinc-200 text-zinc-600 text-xs font-medium px-3 py-1.5 rounded-md shadow-sm hover:bg-zinc-50 transition-colors flex items-center gap-1.5">
                  <iconify-icon icon="solar:filter-linear" width="14"></iconify-icon>
                  Filter
                </button>
                <button className="bg-zinc-900 text-white text-xs font-medium px-3 py-1.5 rounded-md shadow-sm hover:bg-zinc-800 transition-colors flex items-center gap-1.5">
                  <iconify-icon icon="solar:add-square-linear" width="14"></iconify-icon>
                  New Project
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Metric 1 */}
              <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                    <iconify-icon icon="solar:folder-with-files-linear" width="18"></iconify-icon>
                  </div>
                  <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                    +12%
                  </span>
                </div>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                  Active Projects
                </p>
                <h3 className="text-2xl font-semibold text-zinc-900 mt-1 tracking-tight">
                  14
                </h3>
              </div>

              {/* Metric 2 */}
              <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-lg bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-600">
                    <iconify-icon icon="solar:checklist-minimalistic-linear" width="18"></iconify-icon>
                  </div>
                  <span className="text-[10px] font-medium text-zinc-400">Due soon</span>
                </div>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                  Pending Tasks
                </p>
                <h3 className="text-2xl font-semibold text-zinc-900 mt-1 tracking-tight">
                  32
                </h3>
              </div>

              {/* Metric 3 */}
              <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                    <iconify-icon icon="solar:check-circle-linear" width="18"></iconify-icon>
                  </div>
                  <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                    +8%
                  </span>
                </div>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                  Completed
                </p>
                <h3 className="text-2xl font-semibold text-zinc-900 mt-1 tracking-tight">
                  128
                </h3>
              </div>

              {/* Metric 4 */}
              <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                    <iconify-icon icon="solar:clock-circle-linear" width="18"></iconify-icon>
                  </div>
                  <div className="flex -space-x-1.5">
                    <div className="w-5 h-5 rounded-full bg-zinc-200 border border-white text-[8px] flex items-center justify-center font-bold text-zinc-500">
                      JD
                    </div>
                    <div className="w-5 h-5 rounded-full bg-indigo-200 border border-white text-[8px] flex items-center justify-center font-bold text-indigo-700">
                      SK
                    </div>
                  </div>
                </div>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                  Hours Logged
                </p>
                <h3 className="text-2xl font-semibold text-zinc-900 mt-1 tracking-tight">
                  42.5h
                </h3>
              </div>
            </div>

            {/* Main Grid Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chart Section (Left 2/3) */}
              <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-semibold text-zinc-900">Task Completion</h3>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 text-[10px] font-medium bg-zinc-100 text-zinc-900 rounded-md">
                      Weekly
                    </button>
                    <button className="px-2 py-1 text-[10px] font-medium text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition-colors">
                      Monthly
                    </button>
                  </div>
                </div>

                {/* CSS Chart Implementation */}
                <div className="h-48 flex items-end justify-between gap-2 md:gap-4 w-full pt-4 border-b border-zinc-100 pb-2">
                  {/* Bar 1 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full bg-indigo-50 rounded-t-sm relative h-24 group-hover:bg-indigo-100 transition-colors">
                      <div className="absolute bottom-0 left-0 right-0 bg-indigo-500 rounded-t-sm h-[40%]"></div>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Mon</span>
                  </div>
                  {/* Bar 2 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full bg-indigo-50 rounded-t-sm relative h-32 group-hover:bg-indigo-100 transition-colors">
                      <div className="absolute bottom-0 left-0 right-0 bg-indigo-500 rounded-t-sm h-[65%]"></div>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Tue</span>
                  </div>
                  {/* Bar 3 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full bg-indigo-50 rounded-t-sm relative h-28 group-hover:bg-indigo-100 transition-colors">
                      <div className="absolute bottom-0 left-0 right-0 bg-indigo-500 rounded-t-sm h-[50%]"></div>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Wed</span>
                  </div>
                  {/* Bar 4 (Active) */}
                  <div className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full bg-indigo-50 rounded-t-sm relative h-40 group-hover:bg-indigo-100 transition-colors">
                      <div className="absolute bottom-0 left-0 right-0 bg-indigo-600 rounded-t-sm h-[85%]"></div>
                      {/* Tooltip simulation */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        12 Tasks
                      </div>
                    </div>
                    <span className="text-[10px] text-zinc-900 font-semibold">Thu</span>
                  </div>
                  {/* Bar 5 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full bg-indigo-50 rounded-t-sm relative h-36 group-hover:bg-indigo-100 transition-colors">
                      <div className="absolute bottom-0 left-0 right-0 bg-indigo-500/50 rounded-t-sm h-[0%] border-t-2 border-dashed border-indigo-300"></div>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Fri</span>
                  </div>
                  {/* Bar 6 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full bg-indigo-50 rounded-t-sm relative h-16 group-hover:bg-indigo-100 transition-colors">
                      <div className="absolute bottom-0 left-0 right-0 bg-indigo-500/30 rounded-t-sm h-[0%]"></div>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Sat</span>
                  </div>
                </div>
              </div>

              {/* Upcoming / Right Column */}
              <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-sm flex flex-col">
                <h3 className="text-sm font-semibold text-zinc-900 mb-4">Priority Tasks</h3>

                <div className="flex-1 space-y-3">
                  {/* Task Item */}
                  <div className="flex items-start gap-3 p-2 hover:bg-zinc-50 rounded-lg transition-colors cursor-pointer group">
                    <div className="mt-0.5">
                      <div className="w-4 h-4 rounded border border-zinc-300 group-hover:border-zinc-400 flex items-center justify-center"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-zinc-900 truncate group-hover:text-indigo-600 transition-colors">
                        Update API Documentation
                      </p>
                      <p className="text-[10px] text-zinc-500">SaaS Migration • Today</p>
                    </div>
                    <span className="text-[10px] font-medium text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
                      High
                    </span>
                  </div>

                  {/* Task Item */}
                  <div className="flex items-start gap-3 p-2 hover:bg-zinc-50 rounded-lg transition-colors cursor-pointer group">
                    <div className="mt-0.5">
                      <div className="w-4 h-4 rounded border border-zinc-300 group-hover:border-zinc-400 flex items-center justify-center"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-zinc-900 truncate group-hover:text-indigo-600 transition-colors">
                        Fix Navigation Bug
                      </p>
                      <p className="text-[10px] text-zinc-500">Mobile App • Tomorrow</p>
                    </div>
                    <span className="text-[10px] font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                      Med
                    </span>
                  </div>

                  {/* Task Item */}
                  <div className="flex items-start gap-3 p-2 hover:bg-zinc-50 rounded-lg transition-colors cursor-pointer group">
                    <div className="mt-0.5">
                      <div className="w-4 h-4 rounded border border-zinc-300 group-hover:border-zinc-400 flex items-center justify-center"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-zinc-900 truncate group-hover:text-indigo-600 transition-colors">
                        Review Design Assets
                      </p>
                      <p className="text-[10px] text-zinc-500">Q3 Design • Oct 24</p>
                    </div>
                  </div>

                  {/* Task Item */}
                  <div className="flex items-start gap-3 p-2 hover:bg-zinc-50 rounded-lg transition-colors cursor-pointer group">
                    <div className="mt-0.5">
                      <div className="w-4 h-4 rounded border border-zinc-300 group-hover:border-zinc-400 flex items-center justify-center"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-zinc-900 truncate group-hover:text-indigo-600 transition-colors">
                        Prepare Q4 Roadmap
                      </p>
                      <p className="text-[10px] text-zinc-500">Strategy • Oct 28</p>
                    </div>
                  </div>
                </div>

                <button className="mt-4 w-full py-2 text-xs font-medium text-zinc-500 border border-dashed border-zinc-200 rounded-md hover:text-zinc-900 hover:border-zinc-300 transition-colors">
                  View all tasks
                </button>
              </div>
            </div>

            {/* Recent Activity / Projects */}
            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-zinc-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-zinc-900">Recent Projects</h3>
                <button className="text-zinc-400 hover:text-zinc-600">
                  <iconify-icon icon="solar:menu-dots-linear" width="18"></iconify-icon>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50/50 text-zinc-500 font-medium">
                    <tr>
                      <th className="px-5 py-3 font-medium">Project Name</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                      <th className="px-5 py-3 font-medium">Progress</th>
                      <th className="px-5 py-3 font-medium">Team</th>
                      <th className="px-5 py-3 font-medium text-right">Due Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    <tr className="group hover:bg-zinc-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center">
                            <iconify-icon icon="solar:bolt-linear" width="16"></iconify-icon>
                          </div>
                          <div>
                            <p className="font-medium text-zinc-900">SaaS Migration</p>
                            <p className="text-[10px] text-zinc-500">v2.0 Update</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium bg-zinc-100 text-zinc-700 border border-zinc-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-500"></span>
                          In Progress
                        </span>
                      </td>
                      <td className="px-5 py-3 w-48">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 w-[65%] rounded-full"></div>
                          </div>
                          <span className="text-[10px] text-zinc-500 tabular-nums">65%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex -space-x-1.5">
                          <div className="w-6 h-6 rounded-full bg-zinc-100 border border-white flex items-center justify-center text-[9px] font-bold text-zinc-600 ring-1 ring-zinc-50">
                            AM
                          </div>
                          <div className="w-6 h-6 rounded-full bg-indigo-100 border border-white flex items-center justify-center text-[9px] font-bold text-indigo-600 ring-1 ring-zinc-50">
                            SK
                          </div>
                          <div className="w-6 h-6 rounded-full bg-zinc-50 border border-dashed border-zinc-300 flex items-center justify-center text-[10px] text-zinc-400">
                            +2
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right text-zinc-500">Oct 24, 2023</td>
                    </tr>
                    <tr className="group hover:bg-zinc-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <iconify-icon icon="solar:smartphone-linear" width="16"></iconify-icon>
                          </div>
                          <div>
                            <p className="font-medium text-zinc-900">Mobile App</p>
                            <p className="text-[10px] text-zinc-500">iOS &amp; Android</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          On Track
                        </span>
                      </td>
                      <td className="px-5 py-3 w-48">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[32%] rounded-full"></div>
                          </div>
                          <span className="text-[10px] text-zinc-500 tabular-nums">32%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex -space-x-1.5">
                          <div className="w-6 h-6 rounded-full bg-emerald-100 border border-white flex items-center justify-center text-[9px] font-bold text-emerald-600 ring-1 ring-zinc-50">
                            MR
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right text-zinc-500">Nov 12, 2023</td>
                    </tr>
                    <tr className="group hover:bg-zinc-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-amber-100 text-amber-600 flex items-center justify-center">
                            <iconify-icon icon="solar:palette-linear" width="16"></iconify-icon>
                          </div>
                          <div>
                            <p className="font-medium text-zinc-900">Q3 Design Sys</p>
                            <p className="text-[10px] text-zinc-500">Component Library</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-100">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                          Review
                        </span>
                      </td>
                      <td className="px-5 py-3 w-48">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 w-[90%] rounded-full"></div>
                          </div>
                          <span className="text-[10px] text-zinc-500 tabular-nums">90%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex -space-x-1.5">
                          <div className="w-6 h-6 rounded-full bg-zinc-200 border border-white flex items-center justify-center text-[9px] font-bold text-zinc-500 ring-1 ring-zinc-50">
                            JD
                          </div>
                          <div className="w-6 h-6 rounded-full bg-purple-100 border border-white flex items-center justify-center text-[9px] font-bold text-purple-600 ring-1 ring-zinc-50">
                            AL
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right text-zinc-500">Oct 15, 2023</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button for Mobile */}
      <button className="md:hidden fixed bottom-6 right-6 w-12 h-12 bg-zinc-900 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 z-50">
        <iconify-icon icon="solar:add-linear" width="24" height="24"></iconify-icon>
      </button>
    </div>
  );
}
