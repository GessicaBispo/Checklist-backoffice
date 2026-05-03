import { notFound } from "next/navigation";
import {
  getEmployeePerformanceViewModel,
  getEmployeeRouteParams,
} from "@/modules/backoffice/application/backoffice.use-cases";
import { PerformanceView } from "@/modules/backoffice/presentation/views/performance-view";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getEmployeeRouteParams();
}

export default async function PerformancePage({
  params,
}: {
  params: Promise<{ employeeId: string }>;
}) {
  const { employeeId } = await params;
  const viewModel = await getEmployeePerformanceViewModel(employeeId);

  if (!viewModel) {
    notFound();
  }

  return <PerformanceView viewModel={viewModel} />;
}
