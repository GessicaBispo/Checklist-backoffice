import { notFound } from "next/navigation";
import {
  getWorkflowDetailViewModel,
  getWorkflowRouteParams,
} from "@/modules/backoffice/application/backoffice.use-cases";
import { WorkflowDetailView } from "@/modules/backoffice/presentation/views/workflow-detail-view";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getWorkflowRouteParams();
}

export default async function WorkflowPage({
  params,
}: {
  params: Promise<{ workflowId: string }>;
}) {
  const { workflowId } = await params;
  const viewModel = await getWorkflowDetailViewModel(workflowId);

  if (!viewModel) {
    notFound();
  }

  return <WorkflowDetailView viewModel={viewModel} />;
}
