"use client";

import { Sidebar, Header } from "@/components/Layout/Sidebar";
import { KanbanBoard, Task, TaskStatus } from "@/components/Kanban/Board";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

const mockProject = {
  id: "1",
  name: "Website Redesign",
  description: "Redesenho do site corporativo",
  status: "active",
  progress: 65,
  tasksTotal: 12,
  tasksCompleted: 8,
  dueDate: "2024-03-15",
  owner: "João Silva",
};

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Design homepage mockup",
    description: "Create high-fidelity mockup for homepage",
    status: "DONE",
    priority: "HIGH",
    assignee: "João Silva",
    tags: ["design", "homepage"],
    dueDate: "2024-02-20",
  },
  {
    id: "2",
    title: "Implement responsive header",
    description: "Build responsive navigation header component",
    status: "IN_PROGRESS",
    priority: "HIGH",
    assignee: "Maria Santos",
    tags: ["frontend", "component"],
    dueDate: "2024-02-25",
  },
  {
    id: "3",
    title: "Set up CI/CD pipeline",
    description: "Configure GitHub Actions for deployment",
    status: "TESTING",
    priority: "MEDIUM",
    assignee: "Pedro Oliveira",
    tags: ["devops", "ci"],
    dueDate: "2024-02-28",
  },
  {
    id: "4",
    title: "Fix mobile menu animation",
    description: "Mobile menu not closing on outside click",
    status: "FIXING",
    priority: "URGENT",
    assignee: "Ana Costa",
    tags: ["bug", "mobile"],
    dueDate: "2024-02-22",
  },
  {
    id: "5",
    title: "Write API documentation",
    description: "Document all REST API endpoints",
    status: "TODO",
    priority: "LOW",
    assignee: "João Silva",
    tags: ["docs", "api"],
    dueDate: "2024-03-01",
  },
  {
    id: "6",
    title: "Deploy to staging",
    description: "Deploy latest changes to staging environment",
    status: "DEPLOYED",
    priority: "MEDIUM",
    assignee: "Pedro Oliveira",
    tags: ["deploy", "staging"],
    dueDate: "2024-02-26",
  },
];

export default function ProjectDetailPage() {
  const params = useParams();
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [newTaskStatus, setNewTaskStatus] = useState<TaskStatus>("TODO");
  const [newTaskData, setNewTaskData] = useState({
    title: "",
    description: "",
    priority: "MEDIUM" as Task["priority"],
    assignee: "",
    tags: "",
    dueDate: "",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const handleTaskMove = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const handleTaskClick = (task: Task) => {
    console.log("Task clicked:", task);
  };

  const handleAddTask = (status: TaskStatus) => {
    setNewTaskStatus(status);
    setIsNewTaskModalOpen(true);
  };

  const handleCreateTask = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskData.title,
      description: newTaskData.description,
      status: newTaskStatus,
      priority: newTaskData.priority,
      assignee: newTaskData.assignee,
      tags: newTaskData.tags.split(",").map((t) => t.trim()).filter(Boolean),
      dueDate: newTaskData.dueDate || undefined,
    };
    setTasks((prev) => [...prev, newTask]);
    setIsNewTaskModalOpen(false);
    setNewTaskData({
      title: "",
      description: "",
      priority: "MEDIUM",
      assignee: "",
      tags: "",
      dueDate: "",
    });
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const project = {
    ...mockProject,
    tasks: filteredTasks,
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-white">
          <div className="h-full flex flex-col">
            <div className="border-b border-zinc-200 bg-white p-4">
              <div className="mx-auto max-w-7xl">
                <div className="flex items-center gap-4 mb-4">
                  <Link href="/projects">
                    <Button variant="ghost" size="icon">
                      <iconify-icon icon="solar:arrow-left-linear" width={20} />
                    </Button>
                  </Link>
                  <div className="flex-1">
                    <h1 className="text-xl font-semibold text-zinc-900">{project.name}</h1>
                    <p className="text-xs text-zinc-500 mt-0.5">{project.description}</p>
                  </div>
                  <Button variant="secondary" size="icon">
                    <iconify-icon icon="solar:settings-linear" width={18} />
                  </Button>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-xs">
                      <span className="text-zinc-500">Progress: </span>
                      <span className="font-medium text-zinc-700">
                        {project.tasks.filter((t) => t.status === "DONE" || t.status === "DEPLOYED").length}/
                        {project.tasks.length} tasks
                      </span>
                    </div>
                    <div className="h-1.5 w-32 rounded-full bg-zinc-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-zinc-900 transition-all"
                        style={{
                          width: `${(project.tasks.filter((t) => t.status === "DONE" || t.status === "DEPLOYED").length / project.tasks.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative group">
                      <iconify-icon 
                        icon="solar:magnifer-linear" 
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" 
                        width={14} 
                      />
                      <Input
                        placeholder="Search tasks..."
                        className="pl-8 w-40 text-xs h-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Select
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                      className="w-32 text-xs h-8"
                    >
                      <option value="all">All Priority</option>
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High</option>
                      <option value="URGENT">Urgent</option>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-x-auto p-4">
              <div className="mx-auto max-w-7xl h-full">
                <KanbanBoard
                  project={project}
                  onTaskMove={handleTaskMove}
                  onTaskClick={handleTaskClick}
                  onAddTask={handleAddTask}
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      <Modal
        isOpen={isNewTaskModalOpen}
        onClose={() => setIsNewTaskModalOpen(false)}
        title="New Task"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500">Title *</label>
            <Input
              placeholder="Task title"
              value={newTaskData.title}
              onChange={(e) =>
                setNewTaskData({ ...newTaskData, title: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500">Description</label>
            <textarea
              placeholder="Task description..."
              className="flex min-h-[80px] w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm transition-all placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500"
              value={newTaskData.description}
              onChange={(e) =>
                setNewTaskData({ ...newTaskData, description: e.target.value })
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500">Priority</label>
              <Select
                value={newTaskData.priority}
                onChange={(e) =>
                  setNewTaskData({
                    ...newTaskData,
                    priority: e.target.value as Task["priority"],
                  })
                }
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-500">Due Date</label>
              <Input
                type="date"
                value={newTaskData.dueDate}
                onChange={(e) =>
                  setNewTaskData({ ...newTaskData, dueDate: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500">Assignee</label>
            <Input
              placeholder="Assignee name"
              value={newTaskData.assignee}
              onChange={(e) =>
                setNewTaskData({ ...newTaskData, assignee: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-500">Tags (comma separated)</label>
            <Input
              placeholder="design, frontend, urgent"
              value={newTaskData.tags}
              onChange={(e) =>
                setNewTaskData({ ...newTaskData, tags: e.target.value })
              }
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              variant="secondary"
              onClick={() => setIsNewTaskModalOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleCreateTask}>Create Task</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
