import { cache } from "react";
import type {
  EmployeeEntity,
  OccurrenceType,
  RiskLevel,
  RoleEntity,
  TaskStatus,
  WorkflowEntity,
  WorkflowTaskEntity,
} from "@/modules/backoffice/domain/backoffice.types";
import { getBackofficeRepository } from "@/modules/backoffice/infrastructure/backoffice.repository.factory";

export interface WorkflowTaskSnapshot extends WorkflowTaskEntity {
  requiresChecklist: boolean;
  requiresPhoto: boolean;
  requiresVideo: boolean;
  assignedEmployeeName: string;
  assignedRoleName: string;
}

export interface WorkflowSnapshot extends WorkflowEntity {
  ownerRoleName: string;
  progress: number;
  completedTasks: number;
  totalTasks: number;
  blockedTasks: number;
  tasks: WorkflowTaskSnapshot[];
}

export interface EmployeeSnapshot extends EmployeeEntity {
  roleName: string;
  tasksCompleted: number;
  tasksPending: number;
  tasksBlocked: number;
  occurrenceCount: number;
}

export interface RoleSnapshot extends RoleEntity {
  employeeCount: number;
  employees: EmployeeSnapshot[];
}

export interface OccurrenceSnapshot {
  id: string;
  workflowId: string;
  workflowName: string;
  taskId: string;
  taskName: string;
  employeeId: string;
  employeeName: string;
  type: OccurrenceType;
  description: string;
  resolved: boolean;
  createdAt: string;
}

export interface BackofficeSnapshot {
  roles: RoleSnapshot[];
  employees: EmployeeSnapshot[];
  workflows: WorkflowSnapshot[];
  occurrences: OccurrenceSnapshot[];
}

function getEvidenceRequirements(riskLevel: RiskLevel) {
  return {
    requiresChecklist: true,
    requiresPhoto: riskLevel !== "low",
    requiresVideo: riskLevel === "high",
  };
}

function getPendingTaskCount(status: TaskStatus) {
  return status === "pending" || status === "in-progress" ? 1 : 0;
}

export const loadBackofficeSnapshot = cache(async (): Promise<BackofficeSnapshot> => {
  const repository = getBackofficeRepository();
  const [roles, employees, workflows, tasks, occurrences] = await Promise.all([
    repository.listRoles(),
    repository.listEmployees(),
    repository.listWorkflows(),
    repository.listWorkflowTasks(),
    repository.listOccurrences(),
  ]);

  const roleById = new Map(roles.map((role) => [role.id, role]));
  const employeeById = new Map(employees.map((employee) => [employee.id, employee]));
  const tasksByWorkflow = new Map<string, WorkflowTaskEntity[]>();

  for (const task of tasks) {
    const group = tasksByWorkflow.get(task.workflowId);

    if (group) {
      group.push(task);
      continue;
    }

    tasksByWorkflow.set(task.workflowId, [task]);
  }

  const enrichedTasks: WorkflowTaskSnapshot[] = tasks.map((task) => {
    const employee = employeeById.get(task.assignedTo);
    const role = roleById.get(task.assignedRoleId);

    return {
      ...task,
      ...getEvidenceRequirements(task.riskLevel),
      assignedEmployeeName: employee?.name ?? "Colaborador não encontrado",
      assignedRoleName: role?.name ?? "Função não encontrada",
    };
  });

  const enrichedTaskById = new Map(enrichedTasks.map((task) => [task.id, task]));

  const workflowSnapshots: WorkflowSnapshot[] = workflows.map((workflow) => {
    const workflowTasks =
      tasksByWorkflow.get(workflow.id)?.flatMap((task) => {
        const enrichedTask = enrichedTaskById.get(task.id);

        return enrichedTask ? [enrichedTask] : [];
      }) ?? [];
    const totalTasks = workflowTasks.length;
    const completedTasks = workflowTasks.filter((task) => task.status === "completed").length;
    const blockedTasks = workflowTasks.filter((task) => task.status === "blocked").length;

    return {
      ...workflow,
      ownerRoleName: roleById.get(workflow.ownerRoleId)?.name ?? "Função não encontrada",
      progress: totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0,
      completedTasks,
      totalTasks,
      blockedTasks,
      tasks: workflowTasks,
    };
  });

  const tasksByEmployee = new Map<string, WorkflowTaskSnapshot[]>();

  for (const task of enrichedTasks) {
    const group = tasksByEmployee.get(task.assignedTo);

    if (group) {
      group.push(task);
      continue;
    }

    tasksByEmployee.set(task.assignedTo, [task]);
  }

  const occurrencesByEmployee = new Map<string, number>();

  for (const occurrence of occurrences) {
    occurrencesByEmployee.set(
      occurrence.employeeId,
      (occurrencesByEmployee.get(occurrence.employeeId) ?? 0) + 1,
    );
  }

  const employeeSnapshots: EmployeeSnapshot[] = employees.map((employee) => {
    const assignedTasks = tasksByEmployee.get(employee.id) ?? [];

    return {
      ...employee,
      roleName: roleById.get(employee.roleId)?.name ?? "Sem função",
      tasksCompleted: assignedTasks.filter((task) => task.status === "completed").length,
      tasksPending: assignedTasks.reduce(
        (total, task) => total + getPendingTaskCount(task.status),
        0,
      ),
      tasksBlocked: assignedTasks.filter((task) => task.status === "blocked").length,
      occurrenceCount: occurrencesByEmployee.get(employee.id) ?? 0,
    };
  });

  const employeesByRole = new Map<string, EmployeeSnapshot[]>();

  for (const employee of employeeSnapshots) {
    const group = employeesByRole.get(employee.roleId);

    if (group) {
      group.push(employee);
      continue;
    }

    employeesByRole.set(employee.roleId, [employee]);
  }

  const roleSnapshots: RoleSnapshot[] = roles.map((role) => {
    const roleEmployees = employeesByRole.get(role.id) ?? [];

    return {
      ...role,
      employeeCount: roleEmployees.length,
      employees: roleEmployees,
    };
  });

  const workflowById = new Map(workflowSnapshots.map((workflow) => [workflow.id, workflow]));

  const occurrenceSnapshots: OccurrenceSnapshot[] = occurrences.map((occurrence) => ({
    ...occurrence,
    workflowName: workflowById.get(occurrence.workflowId)?.name ?? "Fluxo não encontrado",
    taskName: enrichedTaskById.get(occurrence.taskId)?.name ?? "Tarefa não encontrada",
    employeeName: employeeById.get(occurrence.employeeId)?.name ?? "Colaborador não encontrado",
  }));

  return {
    roles: roleSnapshots,
    employees: employeeSnapshots,
    workflows: workflowSnapshots,
    occurrences: occurrenceSnapshots,
  };
});
