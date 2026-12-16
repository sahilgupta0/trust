import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { routes, type RouteKey } from "@/config/navigation";
import styles from "./page-layout.module.css";

type ContainerProps = ComponentPropsWithoutRef<"div"> & { reading?: boolean };

export function PageContainer({
  reading = false,
  className,
  ...props
}: ContainerProps) {
  const container = reading ? styles.reading : styles.container;
  return (
    <div
      className={className ? `${container} ${className}` : container}
      {...props}
    />
  );
}

type SectionProps = ComponentPropsWithoutRef<"section">;

export function Section({ className, ...props }: SectionProps) {
  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      {...props}
    />
  );
}

export function SectionHeading(props: ComponentPropsWithoutRef<"h2">) {
  return <h2 {...props} />;
}

type BreadcrumbProps = { ancestors?: readonly RouteKey[]; current: string };

export function Breadcrumbs({ ancestors = [], current }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.breadcrumbs}>
        {(["home", ...ancestors] as const).map((key) => (
          <li key={key}>
            <Link href={routes[key].href}>{routes[key].label}</Link>
            <ChevronRight size={14} aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

type PageBannerProps = BreadcrumbProps & {
  summary?: string;
  compact?: boolean;
};

export function PageBanner({
  ancestors,
  current,
  summary,
  compact = false,
}: PageBannerProps) {
  return (
    <div className={styles.banner} data-compact={compact || undefined}>
      <PageContainer>
        <Breadcrumbs ancestors={ancestors} current={current} />
        <h1>{current}</h1>
        {summary && <p>{summary}</p>}
      </PageContainer>
    </div>
  );
}
