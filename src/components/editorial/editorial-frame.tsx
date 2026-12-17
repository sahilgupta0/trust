import type { ReactNode } from "react";
import {
  PageBanner,
  PageContainer,
  Section,
} from "@/components/layout/page-layout";
import type { RouteKey } from "@/config/navigation";
import styles from "./editorial.module.css";

type EditorialFrameProps = {
  title: string;
  currentHref?: string;
  summary: string;
  ancestors?: readonly RouteKey[];
  reading?: boolean;
  children: ReactNode;
};

export function EditorialFrame({
  title,
  currentHref,
  summary,
  ancestors,
  reading = false,
  children,
}: EditorialFrameProps) {
  return (
    <>
      <PageBanner
        current={title}
        currentHref={currentHref}
        summary={summary}
        ancestors={ancestors}
      />
      <Section>
        <PageContainer className={reading ? styles.reading : styles.content}>
          {children}
        </PageContainer>
      </Section>
    </>
  );
}
