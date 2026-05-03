import { notFound } from "next/navigation";
import {
  getWorkflowBuilderViewModel,
  getWorkflowRouteParams,
} from "@/modules/backoffice/application/backoffice.use-cases";
import { WorkflowBuilderViewClient } from "@/modules/backoffice/presentation/views/workflow-builder-view-client";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getWorkflowRouteParams();
}

export default async function EditWorkflowPage({
  params,
}: {
  params: Promise<{ workflowId: string }>;
}) {
  const { workflowId } = await params;
  const viewModel = await getWorkflowBuilderViewModel(workflowId);

  if (!viewModel) {
    notFound();
  }

  return <WorkflowBuilderViewClient mode="edit" initialData={viewModel} />;
}
