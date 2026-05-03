"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";
import type { EmployeeListItemViewModel } from "@/modules/backoffice/application/backoffice.view-models";
import { cn, getInitials, revealStyle } from "@/shared/lib/utils";
import {
  AlertTriangleIcon,
  SearchIcon,
  TrendingUpIcon,
  UserPlusIcon,
} from "@/shared/ui/icons";

function getPerformanceColor(performance: number) {
  if (performance >= 95) {
    return "text-emerald-600";
  }

  if (performance >= 85) {
    return "text-blue-600";
  }

  if (performance >= 75) {
    return "text-amber-600";
  }

  return "text-red-600";
}

export function EmployeesViewClient({
  initialEmployees,
}: {
  initialEmployees: EmployeeListItemViewModel[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const filteredEmployees = initialEmployees.filter((employee) => {
    if (!normalizedQuery) {
      return true;
    }

    return (
      employee.name.toLowerCase().includes(normalizedQuery) ||
      employee.email.toLowerCase().includes(normalizedQuery) ||
      employee.roleName.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Equipe</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            Pessoas e atribuições
          </h2>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Consulte desempenho, carga operacional e ocorrências abertas por colaborador.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-5 text-sm font-medium text-white shadow-sm hover:bg-accent-strong"
        >
          <UserPlusIcon className="h-4 w-4" />
          Adicionar colaborador
        </button>
      </section>

      <section className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar por nome, e-mail ou função"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="h-[54px] w-full rounded-[22px] border border-line/70 bg-white pl-12 pr-4 text-foreground placeholder:text-slate-400"
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {filteredEmployees.map((employee, index) => (
          <Link
            key={employee.id}
            href={`/backoffice/performance/${employee.id}`}
            data-animate="rise"
            style={revealStyle(index)}
            className="block rounded-[26px] border border-line/70 bg-white p-5 shadow-sm hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md"
          >
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb,#173ea9)] text-sm font-semibold text-white">
                {getInitials(employee.name)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{employee.name}</h3>
                <p className="mt-1 truncate text-sm text-muted">{employee.email}</p>
                <span className="mt-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  {employee.roleName}
                </span>
              </div>
            </div>

            <div className="mb-4 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-50 px-3 py-4 text-center">
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {employee.tasksCompleted}
                </p>
                <p className="mt-1 text-xs text-muted">Concluídas</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-3 py-4 text-center">
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {employee.tasksPending}
                </p>
                <p className="mt-1 text-xs text-muted">Em aberto</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-3 py-4 text-center">
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {employee.tasksBlocked}
                </p>
                <p className="mt-1 text-xs text-muted">Bloqueadas</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line/70 pt-4">
              <div className="flex items-center gap-2">
                <TrendingUpIcon className={cn("h-4 w-4", getPerformanceColor(employee.performance))} />
                <span className={cn("text-sm font-medium", getPerformanceColor(employee.performance))}>
                  {employee.performance}% de performance
                </span>
              </div>
              {employee.occurrenceCount > 0 ? (
                <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-amber-700">
                  <AlertTriangleIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">{employee.occurrenceCount}</span>
                </div>
              ) : null}
            </div>
          </Link>
        ))}
      </section>

      {filteredEmployees.length === 0 ? (
        <section className="rounded-[26px] border border-dashed border-line bg-white px-6 py-16 text-center text-muted">
          Nenhum colaborador encontrado para o filtro informado.
        </section>
      ) : null}
    </div>
  );
}
