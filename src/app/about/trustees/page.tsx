import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/institution/institutional-page";
import { SectionHeading } from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { TextLink } from "@/components/ui/links";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import { getTrustees, institution } from "@/content/institution";
import styles from "@/components/institution/institution.module.css";

export const metadata: Metadata = {
  title: routes.trustees.label,
  description: institution.trustees.summary,
};

export default function TrusteesPage() {
  const trustees = getTrustees();
  return (
    <InstitutionalPage
      route="trustees"
      summary={institution.trustees.summary}
      related={["trust", "contact"]}
    >
      {trustees.length === 0 ? (
        <div className={styles.panel}>
          <p>{institution.trustees.pending}</p>
          <TextLink href={routes.contact.href}>{routes.contact.label}</TextLink>
        </div>
      ) : (
        <ul className={styles.trustees}>
          {trustees.map(
            ({ id, image, name, designation, bio, responsibilities, term }) => {
              const photo = image && approvedImage(assets[image]);
              return (
                <li key={id} className={styles.panel}>
                  {photo && (
                    <TempleImage
                      asset={photo}
                      sizes="(min-width: 48rem) 30vw, 95vw"
                      ratio={4 / 3}
                      showCaption
                    />
                  )}
                  <SectionHeading>{name}</SectionHeading>
                  <p className={styles.designation}>{designation}</p>
                  {bio && <p>{bio}</p>}
                  {term && <p>{term}</p>}
                  {!!responsibilities?.length && (
                    <ul>
                      {responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            },
          )}
        </ul>
      )}
    </InstitutionalPage>
  );
}
