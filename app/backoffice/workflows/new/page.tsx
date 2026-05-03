import { getWorkflowBuilderViewModel } from "@/modules/backoffice/application/backoffice.use-cases";
import { WorkflowBuilderViewClient } from "@/modules/backoffice/presentation/views/workflow-builder-view-client";

export default async function NewWorkflowPage() {
  const viewModel = await getWorkflowBuilderViewModel();

  if (!viewModel) {
    throw new Error("Workflow builder data could not be created.");
  }

  return <WorkflowBuilderViewClient mode="create" initialData={viewModel} />;
}
