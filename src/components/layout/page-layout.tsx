import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { routes, type RouteKey } from "@/config/navigation";
import { breadcrumbSchema } from "@/lib/schema";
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
  currentHref?: string;
  summary?: string;
  compact?: boolean;
};

export function PageBanner({
  ancestors = [],
  current,
  currentHref,
  summary,
  compact = false,
}: PageBannerProps) {
  const breadcrumbItems = currentHref
    ? [
        ...(["home", ...ancestors] as const).map((key) => ({
          name: routes[key].label,
          path: routes[key].href,
        })),
        { name: current, path: currentHref },
      ]
    : null;

  return (
    <div className={styles.banner} data-compact={compact || undefined}>
      {breadcrumbItems && <JsonLd data={breadcrumbSchema(breadcrumbItems)} />}
      <PageContainer>
        <Breadcrumbs ancestors={ancestors} current={current} />
        <h1>{current}</h1>
        {summary && <p>{summary}</p>}
      </PageContainer>
    </div>
  );
}
