import Link from "next/link";
import { routes, type RouteKey } from "@/config/navigation";

type NavigationLinkProps = {
  route: RouteKey;
  pathname: string;
  compactLabel?: string;
  onNavigate?: () => void;
};

export function NavigationLink({
  route,
  pathname,
  compactLabel,
  onNavigate,
}: NavigationLinkProps) {
  const { href, label } = routes[route];

  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      aria-label={compactLabel ? label : undefined}
      aria-current={href === pathname ? "page" : undefined}
    >
      {compactLabel ?? label}
    </Link>
  );
}
