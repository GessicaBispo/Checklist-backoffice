"use client";

import Link from "next/link";
import { startTransition, useDeferredValue, useState } from "react";
import type { WorkflowSummaryViewModel } from "@/modules/backoffice/application/backoffice.view-models";
import { revealStyle } from "@/shared/lib/utils";
import {
  AlertTriangleIcon,
  CopyIcon,
  PlusIcon,
  PowerIcon,
  SearchIcon,
} from "@/shared/ui/icons";

function duplicateWorkflow(workflow: WorkflowSummaryViewModel): WorkflowSummaryViewModel {
  const duplicateId = `${workflow.id}-copy-${Date.now()}`;

  return {
    ...workflow,
    id: duplicateId,
    name: `${workflow.name} (cópia)`,
    active: false,
  };
}

export function WorkflowsViewClient({
  initialWorkflows,
}: {
  initialWorkflows: WorkflowSummaryViewModel[];
}) {
  const [workflows, setWorkflows] = useState(initialWorkflows);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const filteredWorkflows = workflows.filter((workflow) => {
    if (!normalizedQuery) {
      return true;
    }

    return (
      workflow.name.toLowerCase().includes(normalizedQuery) ||
      workflow.description.toLowerCase().includes(normalizedQuery)
    );
  });

  function toggleActive(id: string) {
    startTransition(() => {
      setWorkflows((currentWorkflows) =>
        currentWorkflows.map((workflow) =>
          workflow.id === id ? { ...workflow, active: !workflow.active } : workflow,
        ),
      );
    });
  }

  function handleDuplicate(workflow: WorkflowSummaryViewModel) {
    startTransition(() => {
      setWorkflows((currentWorkflows) => [duplicateWorkflow(workflow), ...currentWorkflows]);
    });
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Fluxos</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            Orquestração operacional
          </h2>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Ative, acompanhe e ajuste rotinas críticas com visão consolidada do progresso.
          </p>
        </div>
        <Link
          href="/backoffice/workflows/new"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-5 text-sm font-medium text-white shadow-sm hover:bg-accent-strong"
        >
          <PlusIcon className="h-4 w-4" />
          Novo fluxo
        </Link>
      </section>

      <section className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar fluxos por nome ou descrição"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="h-[54px] w-full rounded-[22px] border border-line/70 bg-white pl-12 pr-4 text-foreground placeholder:text-slate-400"
        />
      </section>

      <section className="space-y-4">
        {filteredWorkflows.map((workflow, index) => (
          <article
            key={workflow.id}
            data-animate="rise"
            style={revealStyle(index)}
            className="rounded-[28px] border border-line/70 bg-white p-5 shadow-sm"
          >
            <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Link
                    href={`/backoffice/workflows/${workflow.id}`}
                    className="text-lg font-semibold tracking-tight text-foreground hover:text-accent"
                  >
                    {workflow.name}
                  </Link>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      workflow.active
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {workflow.active ? "Ativo" : "Inativo"}
                  </span>
                </div>
                <p className="text-sm leading-6 text-muted">{workflow.description}</p>
              </div>

              {workflow.blockedTasks > 0 ? (
                <div className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1.5 text-red-600">
                  <AlertTriangleIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">{workflow.blockedTasks}</span>
                </div>
              ) : null}
            </div>

            <div className="mb-5 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Progresso</span>
                <span className="font-medium text-foreground">{workflow.progress}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-accent" style={{ width: `${workflow.progress}%` }} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
                <span>
                  {workflow.completedTasks} de {workflow.totalTasks} tarefas concluídas
                </span>
                <span>{workflow.cadence}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href={`/backoffice/workflows/${workflow.id}/edit`}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-2xl border border-line/70 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Editar
              </Link>
              <button
                type="button"
                onClick={() => toggleActive(workflow.id)}
                className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl text-sm font-medium ${
                  workflow.active
                    ? "border border-line/70 bg-white text-slate-700 hover:bg-slate-50"
                    : "bg-emerald-600 text-white hover:bg-emerald-700"
                }`}
              >
                <PowerIcon className="h-4 w-4" />
                {workflow.active ? "Desativar" : "Ativar"}
              </button>
              <button
                type="button"
                onClick={() => handleDuplicate(workflow)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-line/70 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <CopyIcon className="h-4 w-4" />
                Duplicar
              </button>
            </div>
          </article>
        ))}
      </section>

      {filteredWorkflows.length === 0 ? (
        <section className="rounded-[26px] border border-dashed border-line bg-white px-6 py-16 text-center text-muted">
          Nenhum fluxo encontrado para o filtro informado.
        </section>
      ) : null}
    </div>
  );
}
