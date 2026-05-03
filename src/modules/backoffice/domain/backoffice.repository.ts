import type {
  EmployeeEntity,
  OccurrenceEntity,
  RoleEntity,
  WorkflowEntity,
  WorkflowTaskEntity,
} from "@/modules/backoffice/domain/backoffice.types";

export interface BackofficeRepository {
  listRoles(): Promise<RoleEntity[]>;
  listEmployees(): Promise<EmployeeEntity[]>;
  listWorkflows(): Promise<WorkflowEntity[]>;
  listWorkflowTasks(): Promise<WorkflowTaskEntity[]>;
  listOccurrences(): Promise<OccurrenceEntity[]>;
}
