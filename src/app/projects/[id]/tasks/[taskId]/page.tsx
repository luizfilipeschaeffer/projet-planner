"use client";

import { Sidebar, Header } from "@/components/Layout/Sidebar";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const mockTask = {
  id: "1",
  title: "Design homepage mockup",
  description: "Create high-fidelity mockup for homepage with modern design principles. The mockup should include responsive breakpoints and follow the brand guidelines.",
  status: "DONE" as const,
  priority: "HIGH" as const,
  assignee: {
    name: "João Silva",
    initials: "JS",
  },
  tags: ["design", "homepage", "ui"],
  dueDate: "2024-02-20",
  createdAt: "2024-02-10",
  updatedAt: "2024-02-18",
  comments: [
    {
      id: "1",
      author: "Maria Santos",
      initials: "MS",
      content: "Looks great! Just a small suggestion for the hero section.",
      createdAt: "2024-02-18",
    },
    {
      id: "2",
      author: "João Silva",
      initials: "JS",
      content: "Thanks! I've updated the hero section based on your feedback.",
      createdAt: "2024-02-18",
    },
  ],
};

const statusColors: Record<string, { bg: string; text: string }> = {
  TODO: { bg: "bg-zinc-100", text: "text-zinc-600" },
  IN_PROGRESS: { bg: "bg-blue-50", text: "text-blue-600" },
  TESTING: { bg: "bg-amber-50", text: "text-amber-600" },
  FIXING: { bg: "bg-rose-50", text: "text-rose-600" },
  DONE: { bg: "bg-emerald-50", text: "text-emerald-600" },
  DEPLOYED: { bg: "bg-purple-50", text: "text-purple-600" },
};

const statusLabels: Record<string, string> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  TESTING: "Testing",
  FIXING: "Fixing",
  DONE: "Done",
  DEPLOYED: "Deployed",
};

const priorityColors: Record<string, { bg: string; text: string }> = {
  LOW: { bg: "bg-emerald-50", text: "text-emerald-500" },
  MEDIUM: { bg: "bg-blue-50", text: "text-blue-500" },
  HIGH: { bg: "bg-amber-50", text: "text-amber-500" },
  URGENT: { bg: "bg-rose-50", text: "text-rose-500" },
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

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}

export default function TaskDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  const taskId = params.taskId as string;
  const task = mockTask;

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-white p-6">
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex items-center gap-4">
              <Link href={`/projects/${projectId}`}>
                <Button variant="ghost" size="icon">
                  <iconify-icon icon="solar:arrow-left-linear" width={20} />
                </Button>
              </Link>
              <div className="flex-1">
                <h1 className="text-xl font-semibold text-zinc-900">{task.title}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColors[task.status].bg} ${statusColors[task.status].text}`}
                  >
                    {statusLabels[task.status]}
                  </span>
                  <span className="text-xs text-zinc-500">
                    Created {formatDate(task.createdAt)}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm">
                  <iconify-icon icon="solar:pen-linear" width={14} className="mr-1.5" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50">
                  <iconify-icon icon="solar:trash-bin-trash-linear" width={14} className="mr-1.5" />
                  Delete
                </Button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-zinc-600 leading-relaxed">{task.description}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {task.comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <div className="w-7 h-7 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[9px] font-bold text-zinc-500">
                            {comment.initials}
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium text-zinc-900">
                                {comment.author}
                              </span>
                              <span className="text-[10px] text-zinc-500">
                                {formatDate(comment.createdAt)}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-600">{comment.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">Status</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColors[task.status].bg} ${statusColors[task.status].text}`}>
                        {statusLabels[task.status]}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">Priority</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${priorityColors[task.priority].bg} ${priorityColors[task.priority].text}`}>
                        <iconify-icon icon="solar:flag-bold" width={12} />
                        {task.priority}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">Due Date</span>
                      <span className="text-xs text-zinc-600 flex items-center gap-1">
                        <iconify-icon icon="solar:calendar-linear" width={14} />
                        {formatDate(task.dueDate)}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Assignee</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                        {task.assignee.initials}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-zinc-900">{task.assignee.name}</p>
                        <p className="text-[10px] text-zinc-500">Assignee</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Tags</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {task.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${tagColors[tag.toLowerCase()] || tagColors.default}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
