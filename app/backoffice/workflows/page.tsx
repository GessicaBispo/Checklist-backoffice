import { getWorkflowsPageViewModel } from "@/modules/backoffice/application/backoffice.use-cases";
import { WorkflowsViewClient } from "@/modules/backoffice/presentation/views/workflows-view-client";

export default async function WorkflowsPage() {
  const workflows = await getWorkflowsPageViewModel();

  return <WorkflowsViewClient initialWorkflows={workflows} />;
}
