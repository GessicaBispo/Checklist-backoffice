import Link from "next/link";
import type { DashboardViewModel } from "@/modules/backoffice/application/backoffice.view-models";
import { cn, formatDateTime, revealStyle } from "@/shared/lib/utils";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  TrendingUpIcon,
} from "@/shared/ui/icons";

export function DashboardView({ viewModel }: { viewModel: DashboardViewModel }) {
  const stats = [
    {
      label: "Progresso geral",
      value: `${Math.round(viewModel.overallProgress)}%`,
      icon: TrendingUpIcon,
      color: "text-blue-600",
      surface: "bg-blue-50",
    },
    {
      label: "Fluxos ativos",
      value: viewModel.activeWorkflowCount,
      icon: CheckCircleIcon,
      color: "text-emerald-600",
      surface: "bg-emerald-50",
    },
    {
      label: "Tarefas bloqueadas",
      value: viewModel.blockedTaskCount,
      icon: AlertTriangleIcon,
      color: "text-red-600",
      surface: "bg-red-50",
    },
    {
      label: "Issues pendentes",
      value: viewModel.pendingIssueCount,
      icon: ClockIcon,
      color: "text-amber-600",
      surface: "bg-amber-50",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section>
        <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Dashboard</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
          Operação em foco
        </h2>
        <p className="mt-2 max-w-2xl text-base text-muted">
          Monitore o avanço dos fluxos, a saúde do sistema e os pontos que exigem ação imediata.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              data-animate="rise"
              style={revealStyle(index)}
              className="rounded-[26px] border border-line/70 bg-white p-5 shadow-sm"
            >
              <div
                className={cn(
                  "mb-4 flex h-12 w-12 items-center justify-center rounded-2xl",
                  stat.surface,
                )}
              >
                <Icon className={cn("h-6 w-6", stat.color)} />
              </div>
              <p className="text-3xl font-semibold tracking-tight text-foreground">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </article>
          );
        })}
      </section>

      {viewModel.criticalOccurrences.length > 0 ? (
        <section
          data-animate="slide"
          style={revealStyle(0, 180)}
          className="rounded-[28px] border border-red-200 bg-red-50/90 p-5"
        >
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-red-100 p-3 text-red-600">
              <AlertTriangleIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold text-red-950">
                {viewModel.criticalOccurrences.length} bloqueio
                {viewModel.criticalOccurrences.length > 1 ? "s" : ""} crítico
                {viewModel.criticalOccurrences.length > 1 ? "s" : ""}
              </h3>
              <p className="mt-1 text-sm text-red-800">
                Essas tarefas precisam de atenção para que o fluxo volte a avançar.
              </p>
              <div className="mt-4 space-y-2">
                {viewModel.criticalOccurrences.map((occurrence) => (
                  <div
                    key={occurrence.id}
                    className="rounded-2xl border border-red-200/80 bg-white/70 px-4 py-3 text-sm text-red-900"
                  >
                    <span className="font-medium">{occurrence.taskName}:</span> {occurrence.description}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground">Fluxos ativos</h3>
              <p className="mt-1 text-sm text-muted">Visão rápida do que está em execução agora.</p>
            </div>
            <Link
              href="/backoffice/workflows"
              className="rounded-full border border-line/70 bg-white px-4 py-2 text-sm font-medium text-accent hover:border-accent/30 hover:bg-panel-muted"
            >
              Ver todos
            </Link>
          </div>

          <div className="space-y-4">
            {viewModel.activeWorkflows.map((workflow, index) => (
              <Link
                key={workflow.id}
                href={`/backoffice/workflows/${workflow.id}`}
                data-animate="rise"
                style={revealStyle(index, 260)}
                className="block rounded-[26px] border border-line/70 bg-white p-5 shadow-sm hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h4 className="text-lg font-semibold tracking-tight text-foreground">{workflow.name}</h4>
                    <p className="mt-1 text-sm text-muted">{workflow.description}</p>
                  </div>
                  {workflow.blockedTasks > 0 ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-600">
                      <AlertTriangleIcon className="h-4 w-4" />
                      {workflow.blockedTasks}
                    </span>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Progresso</span>
                    <span className="font-medium text-foreground">{workflow.progress}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${workflow.progress}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>
                      {workflow.completedTasks} de {workflow.totalTasks} tarefas concluídas
                    </span>
                    <span>{workflow.cadence}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">Notificações recentes</h3>
            <p className="mt-1 text-sm text-muted">Últimos alertas gerados pelas rotinas operacionais.</p>
          </div>

          <div className="space-y-4">
            {viewModel.recentOccurrences.map((occurrence, index) => (
              <article
                key={occurrence.id}
                data-animate="slide"
                style={revealStyle(index, 360)}
                className={cn(
                  "rounded-[24px] border-l-4 bg-white p-5 shadow-sm",
                  occurrence.type === "error" ? "border-l-red-500" : "border-l-blue-500",
                )}
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
                          occurrence.type === "error"
                            ? "bg-red-100 text-red-700"
                            : occurrence.type === "warning"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-blue-100 text-blue-700",
                        )}
                      >
                        {occurrence.type}
                      </span>
                      <span className="truncate text-sm text-muted">{occurrence.taskName}</span>
                    </div>
                    <p className="text-sm leading-6 text-foreground">{occurrence.description}</p>
                  </div>
                  {!occurrence.resolved ? (
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                      Pendente
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <span>{occurrence.employeeName}</span>
                  <span>•</span>
                  <span>{formatDateTime(occurrence.createdAt)}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
