"use client";

import { Sidebar, Header } from "@/components/Layout/Sidebar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useState } from "react";

export default function NewProjectPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
    startDate: "",
    dueDate: "",
    owner: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating project:", formData);
    router.push("/projects");
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-white p-6">
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="flex items-center gap-4">
              <Link href="/projects">
                <Button variant="ghost" size="icon">
                  <iconify-icon icon="solar:arrow-left-linear" width={20} />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-semibold text-zinc-900">New Project</h1>
                <p className="text-sm text-zinc-500 mt-1">
                  Create a new project to organize your tasks
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Project Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-medium text-zinc-500">
                      Project Name *
                    </label>
                    <Input
                      id="name"
                      placeholder="Enter project name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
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
                      placeholder="Describe your project..."
                      className="flex min-h-[100px] w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm transition-all placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="startDate" className="text-xs font-medium text-zinc-500">
                        Start Date
                      </label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={(e) =>
                          setFormData({ ...formData, startDate: e.target.value })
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
                        <option value="active">Active</option>
                        <option value="paused">Paused</option>
                        <option value="completed">Completed</option>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="owner" className="text-xs font-medium text-zinc-500">
                        Owner
                      </label>
                      <Input
                        id="owner"
                        placeholder="Project owner"
                        value={formData.owner}
                        onChange={(e) =>
                        setFormData({ ...formData, owner: e.target.value })
                      }
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Link href="/projects">
                      <Button type="button" variant="secondary">
                        Cancel
                      </Button>
                    </Link>
                    <Button type="submit">Create Project</Button>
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
