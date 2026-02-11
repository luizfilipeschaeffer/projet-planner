"use client";

import { Task } from "./Board";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  onDragStart?: (e: React.DragEvent) => void;
}

const priorityColors: Record<string, { bg: string; text: string; icon: string }> = {
  LOW: { bg: "bg-emerald-50", text: "text-emerald-500", icon: "text-emerald-500" },
  MEDIUM: { bg: "bg-blue-50", text: "text-blue-500", icon: "text-blue-500" },
  HIGH: { bg: "bg-amber-50", text: "text-amber-500", icon: "text-amber-500" },
  URGENT: { bg: "bg-rose-50", text: "text-rose-500", icon: "text-rose-500" },
};

const tagColors: Record<string, string> = {
  backend: "bg-zinc-100 text-zinc-600 border-zinc-200",
  frontend: "bg-indigo-50 text-indigo-600 border-indigo-100",
  auth: "bg-amber-50 text-amber-600 border-amber-100",
  api: "bg-blue-50 text-blue-600 border-blue-100",
  design: "bg-pink-50 text-pink-600 border-pink-100",
  devops: "bg-emerald-50 text-emerald-600 border-emerald-100",
  docs: "bg-zinc-100 text-zinc-500 border-zinc-200",
  bug: "bg-rose-50 text-rose-600 border-rose-100",
  qa: "bg-purple-50 text-purple-600 border-purple-100",
  default: "bg-zinc-100 text-zinc-600 border-zinc-200",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}

export function TaskCard({ task, onClick, onDragStart }: TaskCardProps) {
  return (
    <div
      className={cn(
        "group",
        "bg-white",
        "border border-zinc-200",
        "rounded-lg",
        "p-3",
        "shadow-sm",
        "hover:border-zinc-300",
        "hover:shadow-md",
        "transition-all",
        "cursor-pointer"
      )}
      draggable
      onClick={onClick}
      onDragStart={onDragStart}
    >
      {/* Header: Tags */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex flex-wrap gap-1">
          {task.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className={cn(
                "text-[10px] font-medium px-2 py-0.5 rounded-full border",
                tagColors[tag.toLowerCase()] || tagColors.default
              )}
            >
              {tag}
            </span>
          ))}
        </div>
        <button className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-zinc-600 transition-opacity">
          <iconify-icon icon="solar:menu-dots-linear" width={16} />
        </button>
      </div>

      {/* Title */}
      <h4 className="text-sm font-medium text-zinc-900 mb-2 leading-tight">
        {task.title}
      </h4>

      {/* Description preview if exists */}
      {task.description && (
        <p className="text-xs text-zinc-500 mb-2 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Footer: Metrics & Assignees */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-50">
        <div className="flex items-center gap-3">
          {/* Due Date */}
          {task.dueDate && (
            <div className="flex items-center gap-1 text-zinc-400">
              <iconify-icon icon="solar:calendar-linear" width={14} />
              <span className="text-[10px]">{formatDate(task.dueDate)}</span>
            </div>
          )}
          {/* Priority */}
          <div className={cn("flex items-center gap-1", priorityColors[task.priority].icon)} title={task.priority}>
            <iconify-icon icon="solar:flag-bold" width={14} />
          </div>
        </div>
        {/* Avatar */}
        {task.assignee && (
          <div className={cn(
            "w-5 h-5 rounded-full bg-zinc-100 border border-white flex items-center justify-center text-[9px] font-bold text-zinc-500"
          )}>
            {getInitials(task.assignee)}
          </div>
        )}
      </div>
    </div>
  );
}
