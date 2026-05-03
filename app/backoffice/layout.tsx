import { BackofficeShell } from "@/modules/backoffice/presentation/components/backoffice-shell";

export default function BackofficeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BackofficeShell>{children}</BackofficeShell>;
}
