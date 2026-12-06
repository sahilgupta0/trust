import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ContactDetails,
  LocationMap,
} from "@/components/layout/contact-details";
import {
  PageBanner,
  PageContainer,
  Section,
  SectionHeading,
} from "@/components/layout/page-layout";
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
    title: page.label,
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
  const group = primaryNavigation.find(({ route }) => route === key);
  const parent = primaryNavigation.find(({ route }) =>
    href.startsWith(`${routes[route].href}/`),
  );
  const links = group?.children ?? content.related;

  return (
    <>
      <PageBanner
        ancestors={parent && [parent.route]}
        current={label}
        summary={content.summary}
      />
      <Section>
        <PageContainer reading className={styles.body}>
          {content.notice && <p className={styles.notice}>{content.notice}</p>}
          {content.details === "contact" && <ContactDetails identity />}
          {content.details === "location" && (
            <div className={styles.location}>
              <address>{site.address}</address>
              <LocationMap />
            </div>
          )}
          {links && (
            <nav aria-labelledby="related-heading" className={styles.related}>
              <SectionHeading id="related-heading">
                {group?.children ? "In this section" : "Related information"}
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
