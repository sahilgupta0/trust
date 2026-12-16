import type { ReactNode } from "react";
import { SectionHeading } from "@/components/layout/page-layout";
import { TextLink } from "@/components/ui/links";
import { routes, type RouteKey } from "@/config/navigation";
import styles from "./services.module.css";

type ServiceSectionProps = {
  id: string;
  heading: string;
  children: ReactNode;
};

export function ServiceSection({ id, heading, children }: ServiceSectionProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <SectionHeading id={id}>{heading}</SectionHeading>
      {children}
    </section>
  );
}

export function ServiceNotice({ children }: { children: ReactNode }) {
  return <div className={`${styles.notice} ${styles.section}`}>{children}</div>;
}

type DirectoryItem = { route: RouteKey; summary: string };

export function ServiceDirectory({
  entries,
}: {
  entries: readonly DirectoryItem[];
}) {
  return (
    <ul className={styles.directory}>
      {entries.map(({ route, summary }) => (
        <li className={styles.panel} key={route}>
          <h3>
            <TextLink href={routes[route].href}>{routes[route].label}</TextLink>
          </h3>
          <p>{summary}</p>
        </li>
      ))}
    </ul>
  );
}

type Fact = readonly [label: string, value: string | undefined];

export function ServiceFacts({ entries }: { entries: readonly Fact[] }) {
  const available = entries.filter(([, value]) => value);
  if (available.length === 0) return null;
  return (
    <dl className={styles.facts}>
      {available.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
