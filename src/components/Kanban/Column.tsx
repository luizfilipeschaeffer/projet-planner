"use client";

import { useState } from "react";
import { TaskCard } from "./TaskCard";
import { TaskStatus, Task } from "./Board";
import { cn } from "@/lib/utils";

interface ColumnProps {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
  onTaskClick?: (task: Task) => void;
  onAddTask?: () => void;
}

const priorityOrder: Record<string, number> = {
  URGENT: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

const statusOrder: Record<string, number> = {
  TODO: 0,
  IN_PROGRESS: 1,
  TESTING: 2,
  FIXING: 3,
  DONE: 4,
  DEPLOYED: 5,
};

export function Column({ id, title, tasks, onTaskMove, onTaskClick, onAddTask }: ColumnProps) {
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
    if (priorityDiff !== 0) return priorityDiff;
    return statusOrder[a.status] - statusOrder[b.status];
  });

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
    e.dataTransfer.setData("sourceStatus", id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const taskId = e.dataTransfer.getData("taskId");
    const sourceStatus = e.dataTransfer.getData("sourceStatus");
    
    if (sourceStatus !== id) {
      onTaskMove(taskId, id);
    }
  };

  const getColumnColor = (status: TaskStatus): string => {
    switch (status) {
      case "TODO": return "bg-zinc-400";
      case "IN_PROGRESS": return "bg-blue-500";
      case "TESTING": return "bg-amber-500";
      case "FIXING": return "bg-rose-500";
      case "DONE": return "bg-emerald-500";
      case "DEPLOYED": return "bg-purple-500";
      default: return "bg-zinc-400";
    }
  };

  return (
    <div
      className={cn(
        "w-72 md:w-80 flex flex-col min-w-[288px] max-w-[320px]",
        isDraggingOver && "opacity-75"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
            {title}
          </h3>
          <span className="bg-zinc-100 text-zinc-500 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border border-zinc-200">
            {tasks.length}
          </span>
        </div>
        {onAddTask && (
          <button 
            className="text-zinc-400 hover:text-zinc-600 transition-colors"
            onClick={onAddTask}
          >
            <iconify-icon icon="solar:add-linear" width={16} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-3 pb-2">
        {sortedTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onClick={() => onTaskClick?.(task)}
            onDragStart={(e) => handleDragStart(e, task.id)}
          />
        ))}
      </div>
    </div>
  );
}
