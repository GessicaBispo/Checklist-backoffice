"use client";

import Link from "next/link";
import { startTransition, useState } from "react";
import type {
  SelectOptionViewModel,
  WorkflowBuilderTaskDraftViewModel,
  WorkflowBuilderViewModel,
} from "@/modules/backoffice/application/backoffice.view-models";
import { RiskBadge } from "@/modules/backoffice/presentation/components/risk-badge";
import { AlertCircleIcon, ArrowLeftIcon, PlusIcon, TrashIcon } from "@/shared/ui/icons";

interface WorkflowBuilderViewClientProps {
  mode: "create" | "edit";
  initialData: WorkflowBuilderViewModel;
}

type TaskDraft = WorkflowBuilderTaskDraftViewModel;

function createTaskDraft(): TaskDraft {
  return {
    id: "",
    name: "",
    description: "",
    riskLevel: "low",
    dependencies: [],
    assignmentType: "role",
    assignedTo: "",
  };
}

function renderSelectOptions(options: SelectOptionViewModel[]) {
  return options.map((option) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  ));
}

export function WorkflowBuilderViewClient({
  mode,
  initialData,
}: WorkflowBuilderViewClientProps) {
  const [workflowName, setWorkflowName] = useState(initialData.name);
  const [workflowDescription, setWorkflowDescription] = useState(initialData.description);
  const [workflowCadence, setWorkflowCadence] = useState(initialData.cadence);
  const [tasks, setTasks] = useState<TaskDraft[]>(initialData.tasks);
  const [currentTask, setCurrentTask] = useState<TaskDraft>(createTaskDraft);
  const [saveMessage, setSaveMessage] = useState("");

  function addTask() {
    if (!currentTask.name.trim()) {
      return;
    }

    const nextTask: TaskDraft = {
      ...currentTask,
      id: currentTask.id || `draft-${Date.now()}-${tasks.length + 1}`,
      name: currentTask.name.trim(),
      description: currentTask.description.trim(),
    };

    startTransition(() => {
      setTasks((currentTasks) => [...currentTasks, nextTask]);
      setCurrentTask(createTaskDraft());
      setSaveMessage("");
    });
  }

  function removeTask(taskId: string) {
    startTransition(() => {
      setTasks((currentTasks) =>
        currentTasks
          .filter((task) => task.id !== taskId)
          .map((task) => ({
            ...task,
            dependencies: task.dependencies.filter((dependency) => dependency !== taskId),
          })),
      );
      setCurrentTask((task) => ({
        ...task,
        dependencies: task.dependencies.filter((dependency) => dependency !== taskId),
      }));
    });
  }

  function toggleDependency(taskId: string) {
    setCurrentTask((task) => ({
      ...task,
      dependencies: task.dependencies.includes(taskId)
        ? task.dependencies.filter((dependency) => dependency !== taskId)
        : [...task.dependencies, taskId],
    }));
  }

  function saveWorkflow() {
    if (!workflowName.trim() || tasks.length === 0) {
      return;
    }

    setSaveMessage(
      mode === "edit"
        ? "Fluxo atualizado localmente para validação visual."
        : "Novo fluxo montado localmente para validação visual.",
    );
  }

  const isEditMode = mode === "edit";

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="flex items-center gap-4">
        <Link
          href="/backoffice/workflows"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line/70 bg-white text-foreground hover:bg-panel-muted"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <div>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">
            {isEditMode ? "Editar fluxo" : "Novo fluxo"}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
            {isEditMode ? workflowName : "Construtor de tarefas"}
          </h2>
          <p className="mt-1 text-base text-muted">
            Monte a sequência do fluxo, dependências e responsáveis por etapa.
          </p>
        </div>
      </section>

      <section className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_220px]">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Nome do fluxo</label>
            <input
              type="text"
              value={workflowName}
              onChange={(event) => setWorkflowName(event.target.value)}
              placeholder="Ex.: Checklist de contingência"
              className="h-12 w-full rounded-2xl border border-line/70 bg-white px-4 text-foreground placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Descrição</label>
            <input
              type="text"
              value={workflowDescription}
              onChange={(event) => setWorkflowDescription(event.target.value)}
              placeholder="Resumo do objetivo operacional"
              className="h-12 w-full rounded-2xl border border-line/70 bg-white px-4 text-foreground placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Cadência</label>
            <input
              type="text"
              value={workflowCadence}
              onChange={(event) => setWorkflowCadence(event.target.value)}
              placeholder="Diário • 08:00"
              className="h-12 w-full rounded-2xl border border-line/70 bg-white px-4 text-foreground placeholder:text-slate-400"
            />
          </div>
        </div>
      </section>

      {tasks.length > 0 ? (
        <section className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h3 className="text-xl font-semibold tracking-tight text-foreground">Fluxo visual</h3>
            <p className="mt-1 text-sm text-muted">A ordem abaixo representa a execução esperada.</p>
          </div>

          <div className="space-y-3">
            {tasks.map((task, index) => (
              <div key={task.id} className="flex items-start gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1 rounded-[22px] bg-slate-50 p-4">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-base font-semibold text-foreground">{task.name}</h4>
                      {task.description ? (
                        <p className="mt-1 text-sm leading-6 text-muted">{task.description}</p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeTask(task.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-2xl text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <RiskBadge level={task.riskLevel} size="sm" />
                    {task.dependencies.length > 0 ? (
                      <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                        {task.dependencies.length} dependência
                        {task.dependencies.length > 1 ? "s" : ""}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="rounded-[28px] border border-line/70 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">Nova tarefa</h3>

        <div className="mt-6 space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Nome da tarefa</label>
            <input
              type="text"
              value={currentTask.name}
              onChange={(event) => setCurrentTask((task) => ({ ...task, name: event.target.value }))}
              placeholder="Digite o nome da tarefa"
              className="h-12 w-full rounded-2xl border border-line/70 bg-white px-4 text-foreground placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Descrição</label>
            <textarea
              value={currentTask.description}
              onChange={(event) =>
                setCurrentTask((task) => ({ ...task, description: event.target.value }))
              }
              placeholder="Descreva a etapa, validações e contexto esperado"
              rows={3}
              className="w-full rounded-2xl border border-line/70 bg-white px-4 py-3 text-foreground placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Nível de risco</label>
            <div className="grid gap-3 sm:grid-cols-3">
              {(["low", "medium", "high"] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setCurrentTask((task) => ({ ...task, riskLevel: level }))}
                  className={`h-12 rounded-2xl border-2 text-sm font-medium capitalize ${
                    currentTask.riskLevel === level
                      ? "border-accent bg-blue-50 text-blue-700"
                      : "border-line/70 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {level === "low" ? "Baixo" : level === "medium" ? "Médio" : "Alto"}
                </button>
              ))}
            </div>
            <div className="mt-3 rounded-[22px] bg-slate-50 p-4">
              <div className="flex items-start gap-2">
                <AlertCircleIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-600" />
                <p className="text-sm text-muted">
                  {currentTask.riskLevel === "low" && "Baixo risco: checklist obrigatório."}
                  {currentTask.riskLevel === "medium" &&
                    "Médio risco: checklist e foto obrigatórios."}
                  {currentTask.riskLevel === "high" &&
                    "Alto risco: checklist, foto e vídeo obrigatórios."}
                </p>
              </div>
            </div>
          </div>

          {tasks.length > 0 ? (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Dependências</label>
              <div className="space-y-2">
                {tasks.map((task) => (
                  <label
                    key={task.id}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line/70 px-4 py-3 hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={currentTask.dependencies.includes(task.id)}
                      onChange={() => toggleDependency(task.id)}
                      className="mt-0.5 h-4 w-4 rounded border-line/70 text-accent"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">{task.name}</p>
                      <p className="mt-1 text-xs text-muted">Etapa já adicionada ao fluxo</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Responsável</label>
            <div className="mb-3 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  setCurrentTask((task) => ({
                    ...task,
                    assignmentType: "role",
                    assignedTo: "",
                  }))
                }
                className={`h-12 rounded-2xl border-2 text-sm font-medium ${
                  currentTask.assignmentType === "role"
                    ? "border-accent bg-blue-50 text-blue-700"
                    : "border-line/70 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                Função
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentTask((task) => ({
                    ...task,
                    assignmentType: "employee",
                    assignedTo: "",
                  }))
                }
                className={`h-12 rounded-2xl border-2 text-sm font-medium ${
                  currentTask.assignmentType === "employee"
                    ? "border-accent bg-blue-50 text-blue-700"
                    : "border-line/70 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                Colaborador específico
              </button>
            </div>
            <select
              value={currentTask.assignedTo}
              onChange={(event) =>
                setCurrentTask((task) => ({ ...task, assignedTo: event.target.value }))
              }
              className="h-12 w-full rounded-2xl border border-line/70 bg-white px-4 text-foreground"
            >
              <option value="">Selecione um responsável</option>
              {currentTask.assignmentType === "role"
                ? renderSelectOptions(initialData.roleOptions)
                : renderSelectOptions(initialData.employeeOptions)}
            </select>
          </div>

          <button
            type="button"
            onClick={addTask}
            disabled={!currentTask.name.trim()}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-accent text-sm font-medium text-white disabled:bg-slate-200 disabled:text-slate-400"
          >
            <PlusIcon className="h-5 w-5" />
            Adicionar tarefa ao fluxo
          </button>
        </div>
      </section>

      {tasks.length > 0 ? (
        <section className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/backoffice/workflows"
              className="inline-flex h-12 flex-1 items-center justify-center rounded-2xl border border-line/70 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </Link>
            <button
              type="button"
              onClick={saveWorkflow}
              disabled={!workflowName.trim() || tasks.length === 0}
              className="inline-flex h-12 flex-1 items-center justify-center rounded-2xl bg-emerald-600 text-sm font-medium text-white disabled:bg-slate-200 disabled:text-slate-400"
            >
              {isEditMode ? "Atualizar fluxo" : "Salvar fluxo"}
            </button>
          </div>
          {saveMessage ? (
            <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {saveMessage}
            </p>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
