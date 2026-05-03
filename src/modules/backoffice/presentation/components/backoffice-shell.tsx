import type { ReactNode } from "react";
import { getBackofficeShellViewModel } from "@/modules/backoffice/application/backoffice.use-cases";
import { BackofficeNavigation } from "@/modules/backoffice/presentation/navigation/backoffice-navigation";
import { AlertTriangleIcon } from "@/shared/ui/icons";

export async function BackofficeShell({ children }: { children: ReactNode }) {
  const shell = await getBackofficeShellViewModel();

  return (
    <div className="min-h-screen px-4 py-4 lg:px-6 lg:py-6">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-7xl flex-col overflow-hidden rounded-[28px] border border-line/70 bg-white/80 shadow-[0_30px_80px_rgba(15,31,58,0.10)] backdrop-blur lg:flex-row">
        <aside className="border-b border-line/70 bg-panel-strong px-5 py-6 text-white lg:w-[292px] lg:border-r lg:border-b-0 lg:px-6 lg:py-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-sm uppercase tracking-[0.24em] text-blue-200/80">
                Checklist
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">Backoffice</h1>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-right">
              <p className="text-xs text-blue-100/70">Equipe</p>
              <p className="text-lg font-semibold">{shell.teamSize}</p>
            </div>
          </div>

          <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.08] p-4">
            <p className="text-sm text-blue-100/80">Operação monitorada em tempo real</p>
            <p className="mt-3 text-3xl font-semibold leading-none">{shell.activeWorkflowCount}</p>
            <p className="mt-2 text-sm text-blue-100/80">fluxos ativos neste momento</p>
          </div>

          <BackofficeNavigation />

          <div className="mt-8 rounded-3xl border border-amber-200/20 bg-amber-400/10 p-4 text-sm text-blue-50/90">
            <div className="flex items-start gap-3">
              <AlertTriangleIcon className="mt-0.5 h-5 w-5 text-amber-200" />
              <div>
                <p className="font-medium">Atenção operacional</p>
                <p className="mt-1 text-blue-100/80">
                  {shell.unresolvedOccurrenceCount} ocorrência
                  {shell.unresolvedOccurrenceCount > 1 ? "s" : ""} exigem ação da equipe.
                </p>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-line/70 bg-white/65 px-5 py-4 backdrop-blur lg:px-8">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-display text-xs uppercase tracking-[0.26em] text-accent">
                  Operação viva
                </p>
                <p className="mt-1 text-sm text-muted">
                  Fluxos, pessoas e pendências reunidos num único painel.
                </p>
              </div>
              <div className="rounded-2xl border border-line/70 bg-panel-muted px-4 py-3 text-sm text-muted">
                Atualizado com dados simulados para validação visual do projeto.
              </div>
            </div>
          </header>

          <main className="flex-1 px-5 py-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
