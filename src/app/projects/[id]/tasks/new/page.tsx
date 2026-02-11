"use client";

import { Sidebar, Header } from "@/components/Layout/Sidebar";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useState } from "react";

export default function NewTaskPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "TODO",
    priority: "MEDIUM",
    assignee: "",
    tags: "",
    dueDate: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating task:", formData, "for project:", projectId);
    router.push(`/projects/${projectId}`);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-white p-6">
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="flex items-center gap-4">
              <Link href={`/projects/${projectId}`}>
                <Button variant="ghost" size="icon">
                  <iconify-icon icon="solar:arrow-left-linear" width={20} />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-semibold text-zinc-900">New Task</h1>
                <p className="text-sm text-zinc-500 mt-1">
                  Create a new task for your project
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Task Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="title" className="text-xs font-medium text-zinc-500">
                      Task Title *
                    </label>
                    <Input
                      id="title"
                      placeholder="Enter task title"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="description" className="text-xs font-medium text-zinc-500">
                      Description
                    </label>
                    <textarea
                      id="description"
                      placeholder="Describe the task..."
                      className="flex min-h-[100px] w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm transition-all placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="status" className="text-xs font-medium text-zinc-500">
                        Status
                      </label>
                      <Select
                        id="status"
                        value={formData.status}
                        onChange={(e) =>
                          setFormData({ ...formData, status: e.target.value })
                        }
                      >
                        <option value="TODO">To Do</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="TESTING">Testing</option>
                        <option value="FIXING">Fixing</option>
                        <option value="DONE">Done</option>
                        <option value="DEPLOYED">Deployed</option>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="priority" className="text-xs font-medium text-zinc-500">
                        Priority
                      </label>
                      <Select
                        id="priority"
                        value={formData.priority}
                        onChange={(e) =>
                          setFormData({ ...formData, priority: e.target.value })
                        }
                      >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                        <option value="URGENT">Urgent</option>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="assignee" className="text-xs font-medium text-zinc-500">
                        Assignee
                      </label>
                      <Input
                        id="assignee"
                        placeholder="Assignee name"
                        value={formData.assignee}
                        onChange={(e) =>
                          setFormData({ ...formData, assignee: e.target.value })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="dueDate" className="text-xs font-medium text-zinc-500">
                        Due Date
                      </label>
                      <Input
                        id="dueDate"
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) =>
                          setFormData({ ...formData, dueDate: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="tags" className="text-xs font-medium text-zinc-500">
                      Tags (comma separated)
                    </label>
                    <Input
                      id="tags"
                      placeholder="design, frontend, urgent"
                      value={formData.tags}
                      onChange={(e) =>
                        setFormData({ ...formData, tags: e.target.value })
                      }
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Link href={`/projects/${projectId}`}>
                      <Button type="button" variant="secondary">
                        Cancel
                      </Button>
                    </Link>
                    <Button type="submit">Create Task</Button>
                  </div>
                </CardContent>
              </Card>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
