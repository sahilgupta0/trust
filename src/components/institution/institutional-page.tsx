import type { ReactNode } from "react";
import {
  PageBanner,
  PageContainer,
  Section,
  SectionHeading,
} from "@/components/layout/page-layout";
import { TextLink } from "@/components/ui/links";
import {
  routes,
  type InstitutionalRouteKey,
  type RouteKey,
} from "@/config/navigation";
import styles from "./institution.module.css";

type InstitutionalPageProps = {
  route: InstitutionalRouteKey;
  summary: string;
  children: ReactNode;
  related?: readonly RouteKey[];
};

export function InstitutionalPage({
  route,
  summary,
  children,
  related,
}: InstitutionalPageProps) {
  const { label, href } = routes[route];
  const ancestors = href.startsWith(routes.about.href + "/")
    ? (["about"] as const)
    : [];
  return (
    <>
      <PageBanner
        current={label}
        currentHref={href}
        ancestors={ancestors}
        summary={summary}
      />
      <Section>
        <PageContainer className={styles.body}>
          {children}
          {related && (
            <nav aria-label="Related information" className={styles.related}>
              <SectionHeading>Related Information</SectionHeading>
              <ul>
                {related.map((key) => (
                  <li key={key}>
                    <TextLink href={routes[key].href}>
                      {routes[key].label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </PageContainer>
      </Section>
    </>
  );
}
