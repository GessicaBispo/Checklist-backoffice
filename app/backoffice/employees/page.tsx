import { getEmployeesPageViewModel } from "@/modules/backoffice/application/backoffice.use-cases";
import { EmployeesViewClient } from "@/modules/backoffice/presentation/views/employees-view-client";

export default async function EmployeesPage() {
  const employees = await getEmployeesPageViewModel();

  return <EmployeesViewClient initialEmployees={employees} />;
}
