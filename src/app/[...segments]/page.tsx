import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PageBanner,
  PageContainer,
  Section,
  SectionHeading,
} from "@/components/layout/page-layout";
import { publicServiceViews } from "@/components/services/views";
import { TextLink } from "@/components/ui/links";
import { primaryNavigation, routes } from "@/config/navigation";
import { site } from "@/config/site";
import { findPage, pageEntries } from "@/content/pages";
import styles from "./section-page.module.css";

type SectionPageProps = { params: Promise<{ segments: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pageEntries.map(({ href }) => ({
    segments: href.slice(1).split("/"),
  }));
}

export async function generateMetadata({
  params,
}: SectionPageProps): Promise<Metadata> {
  const { segments } = await params;
  const page = findPage(segments);
  if (!page) notFound();
  return {
    title: page.content.title ?? page.label,
    description:
      page.content.summary ??
      page.content.notice ??
      `${page.label} for ${site.name} in ${site.locality}.`,
  };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { segments } = await params;
  const page = findPage(segments);
  if (!page) notFound();

  const { label, href, key, content } = page;
  const compact = key === "faqs";
  const group = primaryNavigation.find(({ route }) => route === key);
  const parent = primaryNavigation.find(({ route }) =>
    href.startsWith(`${routes[route].href}/`),
  );
  const ServiceView = publicServiceViews[key];
  const links = ServiceView
    ? content.related
    : (group?.children ?? content.related);

  return (
    <>
      <PageBanner
        ancestors={
          parent && !parent.disclosureOnly ? [parent.route] : undefined
        }
        current={content.title ?? label}
        summary={content.summary}
        compact={compact}
      />
      <Section className={compact ? styles.compactSection : undefined}>
        <PageContainer
          reading={!ServiceView}
          className={ServiceView ? styles.serviceBody : styles.body}
        >
          {ServiceView ? (
            <ServiceView />
          ) : (
            content.notice && <p className={styles.notice}>{content.notice}</p>
          )}
          {links && (
            <nav aria-labelledby="related-heading" className={styles.related}>
              <SectionHeading id="related-heading">
                {!ServiceView && group?.children
                  ? "In this section"
                  : "Related information"}
              </SectionHeading>
              <ul>
                {links.map((route) => (
                  <li key={route}>
                    <TextLink href={routes[route].href}>
                      {routes[route].label}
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
