import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/institution/institutional-page";
import { TrustPurpose } from "@/components/institution/trust-purpose";
import { TrustRegistration } from "@/components/layout/contact-details";
import { SectionHeading } from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { institution, trustProfile } from "@/content/institution";
import styles from "@/components/institution/institution.module.css";

export const metadata: Metadata = {
  title: routes.trust.label,
  description: institution.trust.summary,
};

export default function TrustPage() {
  const logo = approvedImage(assets.logo);
  const registrationBanner = approvedImage(assets.registrationBanner);
  const { activities, governance, documents } = trustProfile;

  return (
    <InstitutionalPage
      route="trust"
      summary={institution.trust.summary}
      related={["trustees"]}
    >
      <div className={styles.history}>
        <section
          className={`${styles.panel} ${styles.registration}`}
          aria-labelledby="trust-registration"
        >
          {logo && (
            <div className={styles.logo}>
              <TempleImage asset={logo} sizes="96px" fit="contain" />
            </div>
          )}
          <SectionHeading id="trust-registration">
            Trust Registration
          </SectionHeading>
          <p>{site.name}</p>
          <TrustRegistration />
          <address>{site.address}</address>
        </section>
        <article className={styles.article}>
          <TrustPurpose />
          <section aria-labelledby="trust-governance">
            <SectionHeading id="trust-governance">
              Activities and Governance
            </SectionHeading>
            {governance && <p>{governance}</p>}
            {!!activities?.length && (
              <ul>
                {activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            )}
            {!governance && !activities?.length && (
              <p>{institution.trust.governancePending}</p>
            )}
          </section>
          <section aria-labelledby="trust-documents">
            <SectionHeading id="trust-documents">
              Registration Documents
            </SectionHeading>
            {registrationBanner && (
              <TempleImage
                asset={registrationBanner}
                sizes="(min-width: 64rem) 50vw, 95vw"
                fit="contain"
                showCaption
              />
            )}
            {!!documents?.length && (
              <ul className={styles.documents}>
                {documents.map(({ href, title }) => (
                  <li key={href}>
                    <a href={href}>{title}</a>
                  </li>
                ))}
              </ul>
            )}
            {!documents?.length && !registrationBanner && (
              <p>{institution.trust.documentsPending}</p>
            )}
          </section>
        </article>
      </div>
    </InstitutionalPage>
  );
}
