"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DashboardIcon,
  ShieldCheckIcon,
  UsersIcon,
  WorkflowIcon,
} from "@/shared/ui/icons";
import { cn } from "@/shared/lib/utils";

const navigation = [
  {
    href: "/backoffice",
    label: "Dashboard",
    icon: DashboardIcon,
  },
  {
    href: "/backoffice/workflows",
    label: "Fluxos",
    icon: WorkflowIcon,
  },
  {
    href: "/backoffice/employees",
    label: "Equipe",
    icon: UsersIcon,
  },
  {
    href: "/backoffice/roles",
    label: "Funções",
    icon: ShieldCheckIcon,
  },
];

export function BackofficeNavigation() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
      {navigation.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/backoffice" ? pathname === item.href : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group inline-flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium whitespace-nowrap lg:w-full",
              isActive
                ? "border-white/20 bg-white text-panel-strong shadow-sm"
                : "border-transparent bg-transparent text-blue-100/80 hover:border-white/10 hover:bg-white/10 hover:text-white",
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
