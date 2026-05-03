import { getDashboardViewModel } from "@/modules/backoffice/application/backoffice.use-cases";
import { DashboardView } from "@/modules/backoffice/presentation/views/dashboard-view";

export default async function BackofficePage() {
  const viewModel = await getDashboardViewModel();

  return <DashboardView viewModel={viewModel} />;
}
