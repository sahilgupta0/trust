import Link from "next/link";
import { routes, type RouteKey } from "@/config/navigation";
import styles from "./navigation.module.css";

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
      <span className={styles.linkLabel}>{compactLabel ?? label}</span>
    </Link>
  );
}
