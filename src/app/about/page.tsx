import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/institution/institutional-page";
import { TrustPurpose } from "@/components/institution/trust-purpose";
import { TrustRegistration } from "@/components/layout/contact-details";
import { SectionHeading } from "@/components/layout/page-layout";
import { TextLink } from "@/components/ui/links";
import { DecorativeDivider } from "@/components/ui/ornament";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { historySummary } from "@/content/history";
import { institution } from "@/content/institution";
import styles from "@/components/institution/institution.module.css";

export const metadata: Metadata = {
  title: routes.about.label,
  description: institution.summary,
};

export default function AboutPage() {
  return (
    <InstitutionalPage route="about" summary={institution.summary}>
      <div className={styles.previewGrid}>
        <section aria-labelledby="about-peeth">
          <DecorativeDivider />
          <SectionHeading id="about-peeth">{routes.peeth.label}</SectionHeading>
          {institution.welcome.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <TextLink href={routes.peeth.href}>{routes.peeth.label}</TextLink>
        </section>
        <section className={styles.panel} aria-labelledby="about-trust">
          <SectionHeading id="about-trust">{routes.trust.label}</SectionHeading>
          <p className={styles.registeredName}>{site.name}</p>
          <TrustRegistration />
          <p>{institution.trust.preview}</p>
          <TextLink href={routes.trust.href}>{routes.trust.label}</TextLink>
        </section>
        <TrustPurpose />
        <section aria-labelledby="about-trustees">
          <SectionHeading id="about-trustees">
            {routes.trustees.label}
          </SectionHeading>
          <p>
            Find the Trust’s trustee directory and official contact information.
          </p>
          <TextLink href={routes.trustees.href}>
            View the Trustee Directory
          </TextLink>
        </section>
      </div>
      <section className={styles.heritage} aria-labelledby="heritage-preview">
        <SectionHeading id="heritage-preview">
          The Peeth’s Heritage
        </SectionHeading>
        <p>{historySummary}</p>
        <TextLink href={routes.history.href}>{routes.history.label}</TextLink>
      </section>
    </InstitutionalPage>
  );
}
