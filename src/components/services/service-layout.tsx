import type { ReactNode } from "react";
import { SectionHeading } from "@/components/layout/page-layout";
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
