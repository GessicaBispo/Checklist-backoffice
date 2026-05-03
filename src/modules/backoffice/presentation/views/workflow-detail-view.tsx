import Link from "next/link";
import type { WorkflowDetailViewModel } from "@/modules/backoffice/application/backoffice.view-models";
import { RiskBadge } from "@/modules/backoffice/presentation/components/risk-badge";
import { StatusBadge } from "@/modules/backoffice/presentation/components/status-badge";
import { formatDateTime, revealStyle } from "@/shared/lib/utils";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  CameraIcon,
  CheckCircleIcon,
  ClockIcon,
  EditIcon,
  FileTextIcon,
  VideoIcon,
} from "@/shared/ui/icons";

export function WorkflowDetailView({ viewModel }: { viewModel: WorkflowDetailViewModel }) {
  const stats = [
    {
      label: "Progresso",
      value: `${viewModel.workflow.progress}%`,
      icon: CheckCircleIcon,
      color: "text-emerald-600",
      surface: "bg-emerald-50",
    },
    {
      label: "Tarefas",
      value: viewModel.workflow.totalTasks,
      icon: FileTextIcon,
      color: "text-blue-600",
      surface: "bg-blue-50",
    },
    {
      label: "Bloqueios",
      value: viewModel.workflow.blockedTasks,
      icon: AlertTriangleIcon,
      color: "text-red-600",
      surface: "bg-red-50",
    },
    {
      label: "Pendentes",
      value: viewModel.pendingApprovals,
      icon: ClockIcon,
      color: "text-amber-600",
      surface: "bg-amber-50",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/backoffice/workflows"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line/70 bg-white text-foreground hover:bg-panel-muted"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </Link>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Fluxo</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
              {viewModel.workflow.name}
            </h2>
            <p className="mt-1 max-w-2xl text-base text-muted">{viewModel.workflow.description}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <span
            className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium ${
              viewModel.workflow.active
                ? "bg-emerald-100 text-emerald-700"
                : "bg-slate-200 text-slate-600"
            }`}
          >
            {viewModel.workflow.active ? "Ativo" : "Inativo"}
          </span>
          <Link
            href={`/backoffice/workflows/${viewModel.workflow.id}/edit`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-accent px-4 text-sm font-medium text-white hover:bg-accent-strong"
          >
            <EditIcon className="h-4 w-4" />
            Editar fluxo
          </Link>
        </div>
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
              <div className={`${stat.surface} mb-4 flex h-12 w-12 items-center justify-center rounded-2xl`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <p className="text-3xl font-semibold tracking-tight text-foreground">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <article className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">Sequência de tarefas</h3>
                <p className="mt-1 text-sm text-muted">Etapas atuais, evidências e responsáveis.</p>
              </div>
              <div className="rounded-2xl bg-panel-muted px-4 py-3 text-sm text-muted">
                Próxima execução: <span className="font-medium text-foreground">{viewModel.workflow.cadence}</span>
              </div>
            </div>

            <div className="space-y-4">
              {viewModel.tasks.map((task, index) => (
                <article
                  key={task.id}
                  data-animate="rise"
                  style={revealStyle(index, 140)}
                  className="rounded-[24px] border border-line/70 bg-slate-50 p-5"
                >
                  <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-lg font-semibold tracking-tight text-foreground">{task.name}</h4>
                        <StatusBadge status={task.status} size="sm" />
                      </div>
                      <p className="mt-2 text-sm leading-6 text-muted">{task.description}</p>
                    </div>
                    <RiskBadge level={task.riskLevel} size="sm" />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                    <span className="rounded-full bg-white px-3 py-1">
                      Responsável: <span className="font-medium text-foreground">{task.assignedEmployeeName}</span>
                    </span>
                    <span className="rounded-full bg-white px-3 py-1">
                      Prazo: <span className="font-medium text-foreground">{formatDateTime(task.dueAt)}</span>
                    </span>
                    {task.requiresChecklist ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1">
                        <FileTextIcon className="h-4 w-4" />
                        Checklist
                      </span>
                    ) : null}
                    {task.requiresPhoto ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1">
                        <CameraIcon className="h-4 w-4" />
                        Foto
                      </span>
                    ) : null}
                    {task.requiresVideo ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1">
                        <VideoIcon className="h-4 w-4" />
                        Vídeo
                      </span>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </article>
        </div>

        <div className="space-y-6">
          <article className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">Janela operacional</h3>
            <div className="mt-5 space-y-3 text-sm text-muted">
              <div className="rounded-[22px] bg-slate-50 px-4 py-3">
                Última execução
                <p className="mt-1 font-medium text-foreground">{formatDateTime(viewModel.workflow.lastRun)}</p>
              </div>
              <div className="rounded-[22px] bg-slate-50 px-4 py-3">
                Próxima execução
                <p className="mt-1 font-medium text-foreground">{formatDateTime(viewModel.workflow.nextRun)}</p>
              </div>
              <div className="rounded-[22px] bg-slate-50 px-4 py-3">
                Cadência
                <p className="mt-1 font-medium text-foreground">{viewModel.workflow.cadence}</p>
              </div>
            </div>
          </article>

          <article className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">Ocorrências relacionadas</h3>
            <p className="mt-1 text-sm text-muted">Alertas recentes ligados a este fluxo.</p>

            <div className="mt-5 space-y-3">
              {viewModel.occurrences.map((occurrence, index) => (
                <article
                  key={occurrence.id}
                  data-animate="slide"
                  style={revealStyle(index, 180)}
                  className={`rounded-[22px] border-l-4 bg-slate-50 p-4 ${
                    occurrence.type === "error" ? "border-l-red-500" : "border-l-blue-500"
                  }`}
                >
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
                    {!occurrence.resolved ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-700">
                        Pendente
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm font-medium text-foreground">{occurrence.taskName}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{occurrence.description}</p>
                  <p className="mt-3 text-xs text-muted">{formatDateTime(occurrence.createdAt)}</p>
                </article>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
