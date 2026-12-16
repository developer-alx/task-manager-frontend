"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createTask,
  CreateTaskPayload,
  deleteTask,
  listTasks,
  Task,
  TaskStatus,
  updateTask,
  UpdateTaskPayload,
} from "../services/tasks.service";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao carregar tarefas");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = useCallback(async (payload: CreateTaskPayload) => {
    setError(null);
    const created = await createTask(payload);
    setTasks((prev) => [created, ...prev]);
    return created;
  }, []);

  const editTask = useCallback(async (id: number, payload: UpdateTaskPayload) => {
    setError(null);
    const updated = await updateTask(id, payload);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    return updated;
  }, []);

  const changeStatus = useCallback(
    async (id: number, status: TaskStatus) => {
      return editTask(id, { status });
    },
    [editTask]
  );

  const removeTask = useCallback(async (id: number) => {
    setError(null);
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    editTask,
    changeStatus,
    removeTask,
  };
}
