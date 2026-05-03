import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
      {...props}
    >
      {children}
    </svg>
  );
}

export function DashboardIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="4" rx="1.5" />
      <rect x="13.5" y="10.5" width="7" height="10" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    </IconBase>
  );
}

export function WorkflowIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.5" y="4" width="6" height="6" rx="1.5" />
      <rect x="14.5" y="14" width="6" height="6" rx="1.5" />
      <path d="M9.5 7h5a2 2 0 0 1 2 2v5" />
      <path d="m12.5 11 4 4" />
    </IconBase>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M16.5 19v-1.3a3.2 3.2 0 0 0-3.2-3.2H8.7a3.2 3.2 0 0 0-3.2 3.2V19" />
      <circle cx="11" cy="8" r="3" />
      <path d="M20.5 18.5v-1a2.7 2.7 0 0 0-2.1-2.6" />
      <path d="M17.5 5.8a2.7 2.7 0 0 1 0 5.2" />
    </IconBase>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3.5 6.5 6v4.9c0 4.2 2.2 7.6 5.5 9.1 3.3-1.5 5.5-4.9 5.5-9.1V6L12 3.5Z" />
      <path d="m9.4 12.1 1.8 1.8 3.6-3.8" />
    </IconBase>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="6.2" />
      <path d="m20 20-4.3-4.3" />
    </IconBase>
  );
}

export function UserPlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M15.5 19v-1.1a3.4 3.4 0 0 0-3.4-3.4H8.9a3.4 3.4 0 0 0-3.4 3.4V19" />
      <circle cx="10.5" cy="8" r="3" />
      <path d="M18 8v5" />
      <path d="M15.5 10.5h5" />
    </IconBase>
  );
}

export function TrendingUpIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 16.5 10 10.5l4 4L20 8.5" />
      <path d="M15.5 8.5H20v4.5" />
    </IconBase>
  );
}

export function AlertTriangleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 4.5 3.8 18.7a1.1 1.1 0 0 0 .9 1.8h14.6a1.1 1.1 0 0 0 .9-1.8L12 4.5Z" />
      <path d="M12 9v4.2" />
      <circle cx="12" cy="17" r=".7" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.6 12 2.3 2.4 4.7-4.8" />
    </IconBase>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.8v4.5l3 1.8" />
    </IconBase>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m14.5 6.5-6 5.5 6 5.5" />
      <path d="M9 12h11" />
    </IconBase>
  );
}

export function FileTextIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 3.8h7.2l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1Z" />
      <path d="M14.2 3.8v4h4" />
      <path d="M9 11h6" />
      <path d="M9 15h6" />
    </IconBase>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M5.2 8.5h2.1l1.2-2h7l1.2 2h2.1a1.8 1.8 0 0 1 1.8 1.8v6.7a1.8 1.8 0 0 1-1.8 1.8H5.2a1.8 1.8 0 0 1-1.8-1.8v-6.7a1.8 1.8 0 0 1 1.8-1.8Z" />
      <circle cx="12" cy="13.4" r="3.2" />
    </IconBase>
  );
}

export function VideoIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3.8" y="6.3" width="11.6" height="11.4" rx="1.8" />
      <path d="m15.4 10 4.8-2.2v8.4L15.4 14" />
    </IconBase>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </IconBase>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.8 7h14.4" />
      <path d="m9.2 7 .8-2h4l.8 2" />
      <path d="M7.2 7v11a1.3 1.3 0 0 0 1.3 1.3h7a1.3 1.3 0 0 0 1.3-1.3V7" />
      <path d="M10 10.4v5.4" />
      <path d="M14 10.4v5.4" />
    </IconBase>
  );
}

export function AlertCircleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8.3v4.4" />
      <circle cx="12" cy="16.5" r=".7" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function PowerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 4.3v6.2" />
      <path d="M8 6.5a6.7 6.7 0 1 0 8 0" />
    </IconBase>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8.5" y="8.5" width="10" height="10" rx="1.5" />
      <path d="M6.8 15.5H5.5A1.5 1.5 0 0 1 4 14V5.5A1.5 1.5 0 0 1 5.5 4H14A1.5 1.5 0 0 1 15.5 5.5v1.3" />
    </IconBase>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m6.2 17.8 1.2-4.5 7.4-7.4a1.5 1.5 0 0 1 2.2 0l1.1 1.1a1.5 1.5 0 0 1 0 2.2l-7.4 7.4-4.5 1.2Z" />
      <path d="m13.6 7.1 3.3 3.3" />
    </IconBase>
  );
}
