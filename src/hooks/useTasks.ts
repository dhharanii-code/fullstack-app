import { useState, useEffect } from "react";

export type TaskPriority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  dueDate?: string;
}

const STORAGE_KEY = "taskmanager_tasks";

export function useTasks(userId: string | undefined) {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (!userId) return;
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    setTasks(all.filter((t: Task) => t.userId === userId));
  }, [userId]);

  const persist = (updated: Task[]) => {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const others = all.filter((t: Task) => t.userId !== userId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...others, ...updated]));
    setTasks(updated);
  };

  const addTask = (task: Omit<Task, "id" | "userId" | "createdAt">) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      userId: userId!,
      createdAt: new Date().toISOString(),
    };
    persist([...tasks, newTask]);
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
    persist(updated);
  };

  const deleteTask = (id: string) => {
    persist(tasks.filter((t) => t.id !== id));
  };

  return { tasks, addTask, updateTask, deleteTask };
}
