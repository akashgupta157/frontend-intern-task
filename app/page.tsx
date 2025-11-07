"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Task } from "@/types";
import Protected from "@/components/Protected";
import Navbar from "@/components/Navbar";

const taskSchema = z.object({
  title: z.string().min(2, "Title is required"),
  description: z.string().optional(),
  status: z.enum(["pending", "in-progress", "completed"]),
  priority: z.enum(["low", "medium", "high"]),
});

type TaskFormValues = z.infer<typeof taskSchema>;

const defaultFormValues: TaskFormValues = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
};

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ status: "", priority: "" });
  const [loading, setLoading] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: defaultFormValues,
  });

  const token =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("userData") || "{}")?.token
      : null;

  const fetchTasks = async () => {
    if (!token) return;
    try {
      let url = `/api/tasks?q=${search}`;
      if (filters.status) url += `&status=${filters.status}`;
      if (filters.priority) url += `&priority=${filters.priority}`;

      const { data } = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(data);
    } catch (err) {
      toast.error("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [search, filters]);

  const onSubmit = async (values: TaskFormValues) => {
    setLoading(true);
    try {
      if (editingTask) {
        await axios.patch(`/api/tasks/${editingTask._id}`, values, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Task updated");
        setEditingTask(null);
      } else {
        await axios.post("/api/tasks", values, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success("Task added");
      }
      form.reset(defaultFormValues);
      fetchTasks();
    } catch (err) {
      console.log(err);
      toast.error("Action failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Task deleted");
      fetchTasks();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    form.reset(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    form.reset(defaultFormValues);
  };

  const colorMap = {
    status: {
      pending: "bg-gray-100 text-gray-800",
      "in-progress": "bg-yellow-100 text-yellow-800",
      completed: "bg-green-100 text-green-800",
    },
    priority: {
      low: "bg-green-100 text-green-800",
      medium: "bg-blue-100 text-blue-800",
      high: "bg-red-100 text-red-800",
    },
  };

  return (
    <Protected>
      <div className="bg-gray-50 min-h-screen">
        <Navbar  />
        <div className="space-y-8 mx-auto p-6 max-w-6xl">
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-gray-800">
                  {editingTask ? "Edit Task" : "Add New Task"}
                </CardTitle>
                {editingTask && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Cancel Edit
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="gap-4 grid md:grid-cols-2"
                >
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter task title"
                            {...field}
                            className="border-gray-300 focus:border-purple-500 h-11"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Priority</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="border-gray-300 h-11">
                              <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="border-gray-300 h-11">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="in-progress">
                              In Progress
                            </SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your task"
                            {...field}
                            className="border-gray-300 focus:border-purple-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-3 md:col-span-2">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-purple-600 hover:from-purple-700 to-blue-600 hover:to-blue-700 h-11 font-medium text-white"
                      disabled={loading || !form.formState.isValid}
                    >
                      {loading ? (
                        <div className="flex justify-center items-center gap-2">
                          <Spinner />{" "}
                          {editingTask ? "Updating..." : "Adding..."}
                        </div>
                      ) : editingTask ? (
                        "Update Task"
                      ) : (
                        "Add Task"
                      )}
                    </Button>

                    {editingTask && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancelEdit}
                        className="h-11"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <Input
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-gray-300 max-w-sm h-11"
            />
            <Select
              onValueChange={(v) => setFilters({ ...filters, status: v })}
              value={filters.status}
            >
              <SelectTrigger className="border-gray-300 w-[160px] h-11">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            <Select
              onValueChange={(v) => setFilters({ ...filters, priority: v })}
              value={filters.priority}
            >
              <SelectTrigger className="border-gray-300 w-[160px] h-11">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="gap-4 grid md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <Card
                key={task._id}
                className="bg-white shadow-sm hover:shadow-md border border-gray-200 transition-all"
              >
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="font-semibold text-gray-900 text-lg">
                      {task.title}
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="hover:bg-blue-50 border-blue-300 text-blue-600"
                        onClick={() => handleEdit(task)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="hover:bg-red-50 border-red-300 text-red-600"
                        onClick={() => handleDelete(task._id!)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-3 text-gray-600 text-sm">
                    {task.description || "No description provided"}
                  </p>
                  <div className="flex justify-between text-xs">
                    <span
                      className={`px-2 py-1 rounded-full font-medium ${
                        colorMap.status[task.status]
                      }`}
                    >
                      {task.status}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full font-medium ${
                        colorMap.priority[task.priority]
                      }`}
                    >
                      {task.priority}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {tasks.length === 0 && (
            <p className="mt-10 text-gray-500 text-center">No tasks found</p>
          )}
        </div>
      </div>
    </Protected>
  );
}
