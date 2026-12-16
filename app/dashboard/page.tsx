"use client";

import { FormEvent, useMemo, useState } from "react";
import ProtectedRoute from "@/src/components/ProtectedRoute";
import { useAuth } from "@/src/hooks/useAuth";
import { useTasks } from "@/src/hooks/useTasks";
import { TaskStatus } from "@/src/services/tasks.service";
import { useRouter } from "next/navigation";
import Button from "@/src/components/ui/Button";
import ProfileCard from "@/src/components/ProfileCard";
import { getThemeCssVariables, siteConfig } from "@/src/config/page-config";

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pendente",
  in_progress: "Em progresso",
  completed: "Concluída",
};

export default function DashboardPage() {
  const { logout } = useAuth();
  const router = useRouter();
  const themeStyles = getThemeCssVariables(siteConfig.theme);

  const { tasks, loading, error, fetchTasks, addTask, changeStatus, removeTask } =
    useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState<"all" | TaskStatus>("all");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      pending: tasks.filter((t) => t.status === "pending").length,
      inProgress: tasks.filter((t) => t.status === "in_progress").length,
      completed: tasks.filter((t) => t.status === "completed").length,
    };
  }, [tasks]);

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
      setFormError(err instanceof Error ? err.message : "Erro ao criar tarefa");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ProtectedRoute>
      <main
        style={themeStyles}
        className="page-themed dashboard-shell text-foreground"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <section className="dashboard-panel p-6 backdrop-blur-xl sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="page-eyebrow">{siteConfig.meta.title}</p>
                <h1 className="page-headline mt-3 text-foreground">
                  {siteConfig.content.dashboardHeading}
                </h1>
                <p className="page-body-sm mt-2 max-w-2xl text-muted-foreground">
                  Gerencie suas tarefas com autenticação JWT, renovação automática de sessão e persistência no PostgreSQL.
                </p>
              </div>
              <Button onClick={handleLogout} className="w-full sm:w-auto">
                Logout
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="mt-1 text-2xl font-semibold">{stats.total}</p>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <p className="text-xs text-muted-foreground">Pendentes</p>
                <p className="mt-1 text-2xl font-semibold">{stats.pending}</p>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <p className="text-xs text-muted-foreground">Em progresso</p>
                <p className="mt-1 text-2xl font-semibold">{stats.inProgress}</p>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <p className="text-xs text-muted-foreground">Concluídas</p>
                <p className="mt-1 text-2xl font-semibold">{stats.completed}</p>
              </div>
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-[minmax(300px,340px)_minmax(320px,1fr)]">
            <div className="space-y-6">
              <div className="page-surface-panel p-6 backdrop-blur-xl">
                <h2 className="page-card-title text-foreground">Nova tarefa</h2>
                <form onSubmit={handleCreateTask} className="mt-4 flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Título da tarefa"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                  <textarea
                    placeholder="Descrição (opcional)"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  />
                  {formError && (
                    <p className="text-xs text-red-500">{formError}</p>
                  )}
                  <Button type="submit" disabled={submitting} className="w-full">
                    {submitting ? "Criando..." : "Adicionar tarefa"}
                  </Button>
                </form>
              </div>

              <ProfileCard profile={siteConfig.profile} />
            </div>

            <div className="page-surface-panel p-6 backdrop-blur-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="page-card-title text-foreground">Minhas tarefas</h2>
                <div className="flex flex-wrap gap-2">
                  {(["all", "pending", "in_progress", "completed"] as const).map(
                    (statusKey) => (
                      <button
                        key={statusKey}
                        type="button"
                        onClick={() => setFilter(statusKey)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          filter === statusKey
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-background/50 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {statusKey === "all" ? "Todas" : STATUS_LABELS[statusKey]}
                      </button>
                    )
                  )}
                </div>
              </div>

              {error && (
                <div className="mt-4 flex items-center justify-between rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-400">
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={fetchTasks}
                    className="underline hover:opacity-80"
                  >
                    Tentar novamente
                  </button>
                </div>
              )}

              {loading ? (
                <p className="mt-6 text-sm text-muted-foreground">
                  Carregando tarefas...
                </p>
              ) : filteredTasks.length === 0 ? (
                <p className="mt-6 text-sm text-muted-foreground">
                  Nenhuma tarefa encontrada para este filtro.
                </p>
              ) : (
                <ul className="mt-6 flex flex-col gap-3">
                  {filteredTasks.map((task) => (
                    <li
                      key={task.id}
                      className="flex flex-col gap-3 rounded-xl border border-border/70 bg-background/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-medium ${
                            task.status === "completed"
                              ? "line-through text-muted-foreground"
                              : "text-foreground"
                          }`}
                        >
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status de ${task.title}`}
                          value={task.status}
                          onChange={(e) =>
                            changeStatus(task.id, e.target.value as TaskStatus)
                          }
                          className="rounded-lg border border-border bg-background px-2 py-1.5 text-xs outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="pending">Pendente</option>
                          <option value="in_progress">Em progresso</option>
                          <option value="completed">Concluída</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => removeTask(task.id)}
                          className="rounded-lg border border-red-500/40 px-2.5 py-1.5 text-xs text-red-400 transition hover:bg-red-500/10"
                        >
                          Excluir
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}
