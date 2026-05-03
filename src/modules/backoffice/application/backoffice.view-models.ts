import type {
  OccurrenceType,
  RiskLevel,
  TaskStatus,
} from "@/modules/backoffice/domain/backoffice.types";

export interface BackofficeShellViewModel {
  teamSize: number;
  activeWorkflowCount: number;
  unresolvedOccurrenceCount: number;
}

export interface OccurrenceListItemViewModel {
  id: string;
  workflowId: string;
  workflowName: string;
  taskName: string;
  employeeName: string;
  type: OccurrenceType;
  description: string;
  resolved: boolean;
  createdAt: string;
}

export interface WorkflowSummaryViewModel {
  id: string;
  name: string;
  description: string;
  active: boolean;
  cadence: string;
  progress: number;
  completedTasks: number;
  totalTasks: number;
  blockedTasks: number;
  lastRun: string;
  nextRun: string;
}

export interface DashboardViewModel {
  overallProgress: number;
  activeWorkflowCount: number;
  blockedTaskCount: number;
  pendingIssueCount: number;
  criticalOccurrences: OccurrenceListItemViewModel[];
  activeWorkflows: WorkflowSummaryViewModel[];
  recentOccurrences: OccurrenceListItemViewModel[];
}

export interface EmployeeListItemViewModel {
  id: string;
  name: string;
  email: string;
  roleName: string;
  performance: number;
  tasksCompleted: number;
  tasksPending: number;
  tasksBlocked: number;
  occurrenceCount: number;
}

export interface EmployeeTaskListItemViewModel {
  id: string;
  name: string;
  description: string;
  status: TaskStatus;
  riskLevel: RiskLevel;
  workflowName: string;
  dueAt: string;
  requiresChecklist: boolean;
  requiresPhoto: boolean;
  requiresVideo: boolean;
}

export interface EmployeePerformanceViewModel {
  employee: EmployeeListItemViewModel;
  recentTasks: EmployeeTaskListItemViewModel[];
  occurrences: OccurrenceListItemViewModel[];
}

export interface RoleViewModel {
  id: string;
  name: string;
  description: string;
  employeeCount: number;
  employees: Array<{
    id: string;
    name: string;
    email: string;
  }>;
}

export interface WorkflowTaskDetailViewModel {
  id: string;
  name: string;
  description: string;
  status: TaskStatus;
  riskLevel: RiskLevel;
  assignedEmployeeName: string;
  dueAt: string;
  requiresChecklist: boolean;
  requiresPhoto: boolean;
  requiresVideo: boolean;
}

export interface WorkflowDetailViewModel {
  workflow: WorkflowSummaryViewModel;
  pendingApprovals: number;
  tasks: WorkflowTaskDetailViewModel[];
  occurrences: OccurrenceListItemViewModel[];
}

export interface SelectOptionViewModel {
  value: string;
  label: string;
}

export interface WorkflowBuilderTaskDraftViewModel {
  id: string;
  name: string;
  description: string;
  riskLevel: RiskLevel;
  dependencies: string[];
  assignmentType: "employee" | "role";
  assignedTo: string;
}

export interface WorkflowBuilderViewModel {
  workflowId?: string;
  name: string;
  description: string;
  cadence: string;
  tasks: WorkflowBuilderTaskDraftViewModel[];
  roleOptions: SelectOptionViewModel[];
  employeeOptions: SelectOptionViewModel[];
}
