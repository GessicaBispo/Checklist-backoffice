import { cache } from "react";
import type {
  BackofficeShellViewModel,
  DashboardViewModel,
  EmployeeListItemViewModel,
  EmployeePerformanceViewModel,
  OccurrenceListItemViewModel,
  RoleViewModel,
  WorkflowBuilderViewModel,
  WorkflowDetailViewModel,
  WorkflowSummaryViewModel,
} from "@/modules/backoffice/application/backoffice.view-models";
import { loadBackofficeSnapshot } from "@/modules/backoffice/application/backoffice.snapshot";

function mapOccurrenceListItem(occurrence: Awaited<ReturnType<typeof loadBackofficeSnapshot>>["occurrences"][number]): OccurrenceListItemViewModel {
  return {
    id: occurrence.id,
    workflowId: occurrence.workflowId,
    workflowName: occurrence.workflowName,
    taskName: occurrence.taskName,
    employeeName: occurrence.employeeName,
    type: occurrence.type,
    description: occurrence.description,
    resolved: occurrence.resolved,
    createdAt: occurrence.createdAt,
  };
}

function mapWorkflowSummary(workflow: Awaited<ReturnType<typeof loadBackofficeSnapshot>>["workflows"][number]): WorkflowSummaryViewModel {
  return {
    id: workflow.id,
    name: workflow.name,
    description: workflow.description,
    active: workflow.active,
    cadence: workflow.cadence,
    progress: workflow.progress,
    completedTasks: workflow.completedTasks,
    totalTasks: workflow.totalTasks,
    blockedTasks: workflow.blockedTasks,
    lastRun: workflow.lastRun,
    nextRun: workflow.nextRun,
  };
}

function mapEmployeeSummary(employee: Awaited<ReturnType<typeof loadBackofficeSnapshot>>["employees"][number]): EmployeeListItemViewModel {
  return {
    id: employee.id,
    name: employee.name,
    email: employee.email,
    roleName: employee.roleName,
    performance: employee.performance,
    tasksCompleted: employee.tasksCompleted,
    tasksPending: employee.tasksPending,
    tasksBlocked: employee.tasksBlocked,
    occurrenceCount: employee.occurrenceCount,
  };
}

export const getBackofficeShellViewModel = cache(async (): Promise<BackofficeShellViewModel> => {
  const snapshot = await loadBackofficeSnapshot();

  return {
    teamSize: snapshot.employees.length,
    activeWorkflowCount: snapshot.workflows.filter((workflow) => workflow.active).length,
    unresolvedOccurrenceCount: snapshot.occurrences.filter((occurrence) => !occurrence.resolved).length,
  };
});

export const getDashboardViewModel = cache(async (): Promise<DashboardViewModel> => {
  const snapshot = await loadBackofficeSnapshot();
  const activeWorkflows = snapshot.workflows.filter((workflow) => workflow.active);
  const unresolvedOccurrences = snapshot.occurrences.filter((occurrence) => !occurrence.resolved);
  const criticalOccurrences = unresolvedOccurrences.filter((occurrence) => occurrence.type === "error");
  const overallProgress = activeWorkflows.length
    ? activeWorkflows.reduce((sum, workflow) => sum + workflow.progress, 0) / activeWorkflows.length
    : 0;

  return {
    overallProgress,
    activeWorkflowCount: activeWorkflows.length,
    blockedTaskCount: activeWorkflows.reduce((sum, workflow) => sum + workflow.blockedTasks, 0),
    pendingIssueCount: criticalOccurrences.length,
    criticalOccurrences: criticalOccurrences.map(mapOccurrenceListItem),
    activeWorkflows: activeWorkflows.map(mapWorkflowSummary),
    recentOccurrences: [...snapshot.occurrences]
      .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
      .slice(0, 5)
      .map(mapOccurrenceListItem),
  };
});

export const getEmployeesPageViewModel = cache(async (): Promise<EmployeeListItemViewModel[]> => {
  const snapshot = await loadBackofficeSnapshot();

  return snapshot.employees.map(mapEmployeeSummary);
});

export const getEmployeePerformanceViewModel = cache(
  async (employeeId: string): Promise<EmployeePerformanceViewModel | null> => {
    const snapshot = await loadBackofficeSnapshot();
    const employee = snapshot.employees.find((item) => item.id === employeeId);

    if (!employee) {
      return null;
    }

    const recentTasks = snapshot.workflows
      .flatMap((workflow) =>
        workflow.tasks
          .filter((task) => task.assignedTo === employee.id)
          .map((task) => ({
            id: task.id,
            name: task.name,
            description: task.description,
            status: task.status,
            riskLevel: task.riskLevel,
            workflowName: workflow.name,
            dueAt: task.dueAt,
            requiresChecklist: task.requiresChecklist,
            requiresPhoto: task.requiresPhoto,
            requiresVideo: task.requiresVideo,
          })),
      )
      .slice(0, 5);

    return {
      employee: mapEmployeeSummary(employee),
      recentTasks,
      occurrences: snapshot.occurrences
        .filter((occurrence) => occurrence.employeeId === employee.id)
        .map(mapOccurrenceListItem),
    };
  },
);

export const getRolesPageViewModel = cache(async (): Promise<RoleViewModel[]> => {
  const snapshot = await loadBackofficeSnapshot();

  return snapshot.roles.map((role) => ({
    id: role.id,
    name: role.name,
    description: role.description,
    employeeCount: role.employeeCount,
    employees: role.employees.map((employee) => ({
      id: employee.id,
      name: employee.name,
      email: employee.email,
    })),
  }));
});

export const getWorkflowsPageViewModel = cache(async (): Promise<WorkflowSummaryViewModel[]> => {
  const snapshot = await loadBackofficeSnapshot();

  return snapshot.workflows.map(mapWorkflowSummary);
});

export const getWorkflowDetailViewModel = cache(
  async (workflowId: string): Promise<WorkflowDetailViewModel | null> => {
    const snapshot = await loadBackofficeSnapshot();
    const workflow = snapshot.workflows.find((item) => item.id === workflowId);

    if (!workflow) {
      return null;
    }

    return {
      workflow: mapWorkflowSummary(workflow),
      pendingApprovals: workflow.tasks.filter((task) => task.status === "pending").length,
      tasks: workflow.tasks.map((task) => ({
        id: task.id,
        name: task.name,
        description: task.description,
        status: task.status,
        riskLevel: task.riskLevel,
        assignedEmployeeName: task.assignedEmployeeName,
        dueAt: task.dueAt,
        requiresChecklist: task.requiresChecklist,
        requiresPhoto: task.requiresPhoto,
        requiresVideo: task.requiresVideo,
      })),
      occurrences: snapshot.occurrences
        .filter((occurrence) => occurrence.workflowId === workflow.id)
        .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
        .map(mapOccurrenceListItem),
    };
  },
);

export const getWorkflowBuilderViewModel = cache(
  async (workflowId?: string): Promise<WorkflowBuilderViewModel | null> => {
    const snapshot = await loadBackofficeSnapshot();
    const workflow = workflowId
      ? snapshot.workflows.find((item) => item.id === workflowId) ?? null
      : null;

    if (workflowId && !workflow) {
      return null;
    }

    return {
      workflowId: workflow?.id,
      name: workflow?.name ?? "",
      description: workflow?.description ?? "",
      cadence: workflow?.cadence ?? "",
      tasks:
        workflow?.tasks.map((task) => ({
          id: task.id,
          name: task.name,
          description: task.description,
          riskLevel: task.riskLevel,
          dependencies: task.dependencyIds,
          assignmentType: "employee",
          assignedTo: task.assignedTo,
        })) ?? [],
      roleOptions: [...snapshot.roles]
        .sort((left, right) => left.name.localeCompare(right.name))
        .map((role) => ({
          value: role.id,
          label: role.name,
        })),
      employeeOptions: [...snapshot.employees]
        .sort((left, right) => left.name.localeCompare(right.name))
        .map((employee) => ({
          value: employee.id,
          label: employee.name,
        })),
    };
  },
);

export const getEmployeeRouteParams = cache(async () => {
  const snapshot = await loadBackofficeSnapshot();

  return snapshot.employees.map((employee) => ({
    employeeId: employee.id,
  }));
});

export const getWorkflowRouteParams = cache(async () => {
  const snapshot = await loadBackofficeSnapshot();

  return snapshot.workflows.map((workflow) => ({
    workflowId: workflow.id,
  }));
});
