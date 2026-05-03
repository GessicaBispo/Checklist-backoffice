export type RiskLevel = "low" | "medium" | "high";
export type TaskStatus = "completed" | "in-progress" | "blocked" | "pending";
export type OccurrenceType = "error" | "warning" | "info";

export interface RoleEntity {
  id: string;
  name: string;
  description: string;
}

export interface EmployeeEntity {
  id: string;
  name: string;
  email: string;
  roleId: string;
  performance: number;
}

export interface WorkflowEntity {
  id: string;
  name: string;
  description: string;
  active: boolean;
  cadence: string;
  ownerRoleId: string;
  lastRun: string;
  nextRun: string;
}

export interface WorkflowTaskEntity {
  id: string;
  workflowId: string;
  name: string;
  description: string;
  status: TaskStatus;
  riskLevel: RiskLevel;
  assignedTo: string;
  assignedRoleId: string;
  dependencyIds: string[];
  dueAt: string;
}

export interface OccurrenceEntity {
  id: string;
  workflowId: string;
  taskId: string;
  employeeId: string;
  type: OccurrenceType;
  description: string;
  resolved: boolean;
  createdAt: string;
}
