"use client";

import { useState } from "react";
import { Column } from "./Column";
import { TaskStatus, Task } from "./Board";
import { cn } from "@/lib/utils";

export type { TaskStatus, Task };

export interface Project {
  id: string;
  name: string;
  description?: string;
  tasks: Task[];
}

const columns: { id: TaskStatus; title: string }[] = [
  { id: "TODO", title: "To Do" },
  { id: "IN_PROGRESS", title: "In Progress" },
  { id: "TESTING", title: "Testing" },
  { id: "FIXING", title: "Fixing" },
  { id: "DONE", title: "Done" },
  { id: "DEPLOYED", title: "Deployed" },
];

interface KanbanBoardProps {
  project: Project;
  onTaskMove?: (taskId: string, newStatus: TaskStatus) => void;
  onTaskClick?: (task: Task) => void;
  onAddTask?: (status: TaskStatus) => void;
}

export function KanbanBoard({ project, onTaskMove, onTaskClick, onAddTask }: KanbanBoardProps) {
  const [tasks, setTasks] = useState<Task[]>(project.tasks);

  const handleTaskMove = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    onTaskMove?.(taskId, newStatus);
  };

  const getTasksByStatus = (status: TaskStatus) =>
    tasks.filter((task) => task.status === status);

  return (
    <div className="flex h-full gap-5 overflow-x-auto pb-4">
      {columns.map((column) => (
        <Column
          key={column.id}
          id={column.id}
          title={column.title}
          tasks={getTasksByStatus(column.id)}
          onTaskMove={handleTaskMove}
          onTaskClick={onTaskClick}
          onAddTask={onAddTask ? () => onAddTask(column.id) : undefined}
        />
      ))}
    </div>
  );
}
