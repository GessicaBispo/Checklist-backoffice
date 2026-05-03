import Link from "next/link";
import type { EmployeePerformanceViewModel } from "@/modules/backoffice/application/backoffice.view-models";
import { formatDateTime, getInitials, revealStyle } from "@/shared/lib/utils";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  CameraIcon,
  CheckCircleIcon,
  ClockIcon,
  FileTextIcon,
  VideoIcon,
} from "@/shared/ui/icons";
import { StatusBadge } from "@/modules/backoffice/presentation/components/status-badge";

export function PerformanceView({ viewModel }: { viewModel: EmployeePerformanceViewModel }) {
  const stats = [
    {
      label: "Concluídas",
      value: viewModel.employee.tasksCompleted,
      icon: CheckCircleIcon,
      color: "text-emerald-600",
      surface: "bg-emerald-50",
    },
    {
      label: "Em aberto",
      value: viewModel.employee.tasksPending,
      icon: ClockIcon,
      color: "text-blue-600",
      surface: "bg-blue-50",
    },
    {
      label: "Bloqueadas",
      value: viewModel.employee.tasksBlocked,
      icon: AlertTriangleIcon,
      color: "text-red-600",
      surface: "bg-red-50",
    },
    {
      label: "Ocorrências",
      value: viewModel.employee.occurrenceCount,
      icon: FileTextIcon,
      color: "text-amber-600",
      surface: "bg-amber-50",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="flex items-center gap-4">
        <Link
          href="/backoffice/employees"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line/70 bg-white text-foreground hover:bg-panel-muted"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <div>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Desempenho</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
            {viewModel.employee.name}
          </h2>
          <p className="mt-1 text-base text-muted">Indicadores individuais e tarefas recentes.</p>
        </div>
      </section>

      <section
        data-animate="rise"
        style={revealStyle(0)}
        className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm"
      >
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb,#173ea9)] text-xl font-semibold text-white">
              {getInitials(viewModel.employee.name)}
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                {viewModel.employee.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{viewModel.employee.email}</p>
              <span className="mt-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {viewModel.employee.roleName}
              </span>
            </div>
          </div>

          <div className="rounded-[24px] border border-line/70 bg-panel-muted px-5 py-4 text-right">
            <p className="text-4xl font-semibold tracking-tight text-foreground">
              {viewModel.employee.performance}%
            </p>
            <p className="mt-1 text-sm text-muted">Performance consolidada</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                data-animate="rise"
                style={revealStyle(index, 120)}
                className="rounded-[24px] border border-line/70 bg-slate-50 p-4 text-center"
              >
                <div
                  className={`${stat.surface} mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl`}
                >
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <p className="text-3xl font-semibold tracking-tight text-foreground">{stat.value}</p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h3 className="text-xl font-semibold tracking-tight text-foreground">Tarefas recentes</h3>
          <p className="mt-1 text-sm text-muted">Atividades já atribuídas neste ciclo operacional.</p>
        </div>

        <div className="space-y-4">
          {viewModel.recentTasks.map((task, index) => (
            <article
              key={task.id}
              data-animate="rise"
              style={revealStyle(index, 220)}
              className="rounded-[24px] border border-line/70 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h4 className="text-lg font-semibold tracking-tight text-foreground">{task.name}</h4>
                  <p className="mt-1 text-sm text-muted">{task.workflowName}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{task.description}</p>
                </div>
                <StatusBadge status={task.status} size="sm" />
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                {task.requiresChecklist ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                    <FileTextIcon className="h-4 w-4" />
                    Checklist
                  </span>
                ) : null}
                {task.requiresPhoto ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                    <CameraIcon className="h-4 w-4" />
                    Foto
                  </span>
                ) : null}
                {task.requiresVideo ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                    <VideoIcon className="h-4 w-4" />
                    Vídeo
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {viewModel.occurrences.length > 0 ? (
        <section>
          <div className="mb-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">Ocorrências</h3>
            <p className="mt-1 text-sm text-muted">Histórico recente de alertas e observações.</p>
          </div>

          <div className="space-y-4">
            {viewModel.occurrences.map((occurrence, index) => (
              <article
                key={occurrence.id}
                data-animate="slide"
                style={revealStyle(index, 320)}
                className={`rounded-[24px] border-l-4 bg-white p-5 shadow-sm ${
                  occurrence.type === "error" ? "border-l-red-500" : "border-l-blue-500"
                }`}
              >
                <div className="mb-2 flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                          occurrence.type === "error"
                            ? "bg-red-100 text-red-700"
                            : occurrence.type === "warning"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {occurrence.type}
                      </span>
                      <span className="text-sm text-muted">{occurrence.taskName}</span>
                    </div>
                    <p className="text-sm leading-6 text-foreground">{occurrence.description}</p>
                  </div>
                  {!occurrence.resolved ? (
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                      Pendente
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-muted">{formatDateTime(occurrence.createdAt)}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
