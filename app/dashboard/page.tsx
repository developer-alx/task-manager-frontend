"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  ListTodo,
  LogOut,
  Plus,
  Trash2,
} from "lucide-react";
import ProtectedRoute from "@/src/components/ProtectedRoute";
import { useAuth } from "@/src/hooks/useAuth";
import { useTasks } from "@/src/hooks/useTasks";
import { TaskStatus } from "@/src/services/tasks.service";
import { ThemeToggle } from "@/src/components/ThemeToggle";

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pendente",
  in_progress: "Em progresso",
  completed: "Concluída",
};

const STATUS_BADGE: Record<TaskStatus, string> = {
  pending:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  in_progress:
    "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  completed:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

export default function DashboardPage() {
  const { logout } = useAuth();
  const router = useRouter();
  const { tasks, loading, error, fetchTasks, addTask, changeStatus, removeTask } =
    useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState<"all" | TaskStatus>("all");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((t) => t.status === "pending").length,
      inProgress: tasks.filter((t) => t.status === "in_progress").length,
      completed: tasks.filter((t) => t.status === "completed").length,
    }),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  function handleLogout() {
    logout();
    router.push("/login");
  }

  async function handleCreateTask(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setFormError("Informe um título para a tarefa.");
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      await addTask({
        title: title.trim(),
        description: description.trim() || undefined,
        status: "pending",
      });
      setTitle("");
      setDescription("");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erro ao criar tarefa.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100">
        {/* Header compacto */}
        <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
                <ListTodo className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-sm font-semibold leading-none sm:text-base">
                  Task Manager
                </h1>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Painel de Tarefas
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
          {/* Métricas */}
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Total
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                {stats.total}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                <Clock className="h-3.5 w-3.5" />
                Pendentes
              </div>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                {stats.pending}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Em progresso
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                {stats.inProgress}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Concluídas
              </div>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                {stats.completed}
              </p>
            </div>
          </section>

          {/* Grid Principal */}
          <section className="grid gap-6 lg:grid-cols-[340px_1fr]">
            {/* Nova Tarefa */}
            <aside className="h-fit rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <h2 className="text-base font-semibold">Nova tarefa</h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Adicione um item ao seu fluxo de trabalho.
              </p>

              <form onSubmit={handleCreateTask} className="mt-4 flex flex-col gap-3">
                <div>
                  <label
                    htmlFor="task-title"
                    className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Título
                  </label>
                  <input
                    id="task-title"
                    type="text"
                    placeholder="Ex.: Estudar PostgreSQL"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="task-desc"
                    className="mb-1 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Descrição (opcional)
                  </label>
                  <textarea
                    id="task-desc"
                    placeholder="Detalhes ou anotações..."
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full resize-none rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-red-600 dark:text-red-400">{formError}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  <Plus className="h-4 w-4" />
                  {submitting ? "Adicionando..." : "Adicionar tarefa"}
                </button>
              </form>
            </aside>

            {/* Lista de Tarefas */}
            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex flex-col gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
                <h2 className="text-base font-semibold">Minhas tarefas</h2>
                <div className="flex flex-wrap gap-1.5">
                  {(["all", "pending", "in_progress", "completed"] as const).map(
                    (statusKey) => (
                      <button
                        key={statusKey}
                        type="button"
                        onClick={() => setFilter(statusKey)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                          filter === statusKey
                            ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                            : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                        }`}
                      >
                        {statusKey === "all" ? "Todas" : STATUS_LABELS[statusKey]}
                      </button>
                    )
                  )}
                </div>
              </div>

              {error && (
                <div className="mt-4 flex items-center justify-between rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={fetchTasks}
                    className="font-medium underline"
                  >
                    Tentar novamente
                  </button>
                </div>
              )}

              {loading ? (
                <p className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  Carregando tarefas...
                </p>
              ) : filteredTasks.length === 0 ? (
                <p className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  Nenhuma tarefa encontrada para este filtro.
                </p>
              ) : (
                <ul className="mt-4 flex flex-col divide-y divide-zinc-200 dark:divide-zinc-800">
                  {filteredTasks.map((task) => (
                    <li
                      key={task.id}
                      className="flex flex-col gap-3 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={`text-sm font-medium ${
                              task.status === "completed"
                                ? "text-zinc-400 line-through dark:text-zinc-500"
                                : "text-zinc-900 dark:text-zinc-100"
                            }`}
                          >
                            {task.title}
                          </p>
                          <span
                            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${STATUS_BADGE[task.status]}`}
                          >
                            {STATUS_LABELS[task.status]}
                          </span>
                        </div>
                        {task.description && (
                          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Alterar status de ${task.title}`}
                          value={task.status}
                          onChange={(e) =>
                            changeStatus(task.id, e.target.value as TaskStatus)
                          }
                          className="h-8 rounded-md border border-zinc-300 bg-white px-2 text-xs text-zinc-700 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                        >
                          <option value="pending">Pendente</option>
                          <option value="in_progress">Em progresso</option>
                          <option value="completed">Concluída</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => removeTask(task.id)}
                          title="Excluir tarefa"
                          aria-label={`Excluir ${task.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
