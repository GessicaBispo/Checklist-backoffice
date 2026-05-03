"use client";

import { startTransition, useState } from "react";
import type { RoleViewModel } from "@/modules/backoffice/application/backoffice.view-models";
import { getInitials, revealStyle } from "@/shared/lib/utils";
import { EditIcon, PlusIcon, TrashIcon, UsersIcon } from "@/shared/ui/icons";

export function RolesViewClient({ initialRoles }: { initialRoles: RoleViewModel[] }) {
  const [roles, setRoles] = useState(initialRoles);
  const [isCreating, setIsCreating] = useState(false);
  const [newRole, setNewRole] = useState({ name: "", description: "" });

  function createRole() {
    if (!newRole.name.trim()) {
      return;
    }

    startTransition(() => {
      setRoles((currentRoles) => [
        ...currentRoles,
        {
          id: `r${currentRoles.length + 1}`,
          name: newRole.name.trim(),
          description: newRole.description.trim() || "Função criada para expansão do fluxo operacional.",
          employeeCount: 0,
          employees: [],
        },
      ]);
      setNewRole({ name: "", description: "" });
      setIsCreating(false);
    });
  }

  function removeRole(roleId: string) {
    startTransition(() => {
      setRoles((currentRoles) => currentRoles.filter((role) => role.id !== roleId));
    });
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Funções</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
            Papéis e cobertura da equipe
          </h2>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Organize responsabilidades, permissões e distribuição de pessoas por função.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsCreating((current) => !current)}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-5 text-sm font-medium text-white shadow-sm hover:bg-accent-strong"
        >
          <PlusIcon className="h-4 w-4" />
          Nova função
        </button>
      </section>

      {isCreating ? (
        <section
          data-animate="rise"
          style={revealStyle(0)}
          className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm"
        >
          <h3 className="text-xl font-semibold tracking-tight text-foreground">Criar nova função</h3>
          <div className="mt-5 grid gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Nome da função</label>
              <input
                type="text"
                value={newRole.name}
                onChange={(event) => setNewRole((current) => ({ ...current, name: event.target.value }))}
                placeholder="Ex.: Fiscal de abertura"
                className="h-12 w-full rounded-2xl border border-line/70 bg-white px-4 text-foreground placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Descrição</label>
              <textarea
                value={newRole.description}
                onChange={(event) =>
                  setNewRole((current) => ({ ...current, description: event.target.value }))
                }
                placeholder="Descreva responsabilidades e contexto operacional"
                rows={3}
                className="w-full rounded-2xl border border-line/70 bg-white px-4 py-3 text-foreground placeholder:text-slate-400"
              />
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="h-11 flex-1 rounded-2xl border border-line/70 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={createRole}
              disabled={!newRole.name.trim()}
              className="h-11 flex-1 rounded-2xl bg-accent text-sm font-medium text-white disabled:bg-slate-200 disabled:text-slate-400"
            >
              Criar função
            </button>
          </div>
        </section>
      ) : null}

      <section className="space-y-4">
        {roles.map((role, index) => (
          <article
            key={role.id}
            data-animate="rise"
            style={revealStyle(index, 120)}
            className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm"
          >
            <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{role.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{role.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm text-muted">
                  <UsersIcon className="h-4 w-4" />
                  {role.employeeCount} colaborador{role.employeeCount !== 1 ? "es" : ""}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label={`Editar ${role.name}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line/70 bg-white text-slate-600 hover:bg-slate-50"
                >
                  <EditIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Remover ${role.name}`}
                  onClick={() => removeRole(role.id)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line/70 bg-white text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {role.employees.length > 0 ? (
              <div className="border-t border-line/70 pt-5">
                <p className="mb-3 text-sm font-medium text-slate-700">Colaboradores na função</p>
                <div className="space-y-2">
                  {role.employees.map((employee) => (
                    <div
                      key={employee.id}
                      className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb,#173ea9)] text-xs font-semibold text-white">
                        {getInitials(employee.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">{employee.name}</p>
                        <p className="truncate text-xs text-muted">{employee.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </section>
    </div>
  );
}
