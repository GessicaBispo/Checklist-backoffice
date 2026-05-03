import type { BackofficeRepository } from "@/modules/backoffice/domain/backoffice.repository";
import type {
  EmployeeEntity,
  OccurrenceEntity,
  RoleEntity,
  WorkflowEntity,
  WorkflowTaskEntity,
} from "@/modules/backoffice/domain/backoffice.types";
import {
  employeeSeeds,
  occurrenceSeeds,
  roleSeeds,
  workflowSeeds,
} from "@/modules/backoffice/infrastructure/mock/backoffice.seed";

export class MockBackofficeRepository implements BackofficeRepository {
  async listRoles(): Promise<RoleEntity[]> {
    return roleSeeds;
  }

  async listEmployees(): Promise<EmployeeEntity[]> {
    return employeeSeeds;
  }

  async listWorkflows(): Promise<WorkflowEntity[]> {
    return workflowSeeds.map((workflow) => ({
      id: workflow.id,
      name: workflow.name,
      description: workflow.description,
      active: workflow.active,
      cadence: workflow.cadence,
      ownerRoleId: workflow.ownerRoleId,
      lastRun: workflow.lastRun,
      nextRun: workflow.nextRun,
    }));
  }

  async listWorkflowTasks(): Promise<WorkflowTaskEntity[]> {
    return workflowSeeds.flatMap((workflow) => workflow.tasks);
  }

  async listOccurrences(): Promise<OccurrenceEntity[]> {
    return occurrenceSeeds;
  }
}
