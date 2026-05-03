import { getRolesPageViewModel } from "@/modules/backoffice/application/backoffice.use-cases";
import { RolesViewClient } from "@/modules/backoffice/presentation/views/roles-view-client";

export default async function RolesPage() {
  const roles = await getRolesPageViewModel();

  return <RolesViewClient initialRoles={roles} />;
}
