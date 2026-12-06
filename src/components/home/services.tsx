import { CircleHelp, Flame, HandHeart } from "lucide-react";
import {
  ContactDetails,
  LocationMap,
} from "@/components/layout/contact-details";
import {
  PageContainer,
  Section,
  SectionHeading,
} from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { ButtonLink, TextLink } from "@/components/ui/links";
import { DecorativeDivider, Lotus } from "@/components/ui/ornament";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { homeContent } from "@/content/home";
import styles from "./home.module.css";

const sevaLinks = [
  { key: "pujas", Icon: Flame, label: routes.pujas.label },
  { key: "sevas", Icon: HandHeart, label: routes.sevas.label },
  { key: "enquiry", Icon: CircleHelp, label: "Enquire about Puja or Seva" },
] as const;

export function PujaAndSeva() {
  return (
    <section className={styles.prose} aria-labelledby="puja-and-seva">
      <DecorativeDivider />
      <SectionHeading id="puja-and-seva">
        {homeContent.sevaHeading}
      </SectionHeading>
      <p>{homeContent.sevaSummary}</p>
      <ul className={styles.sevaLinks}>
        {sevaLinks.map(({ key, Icon, label }) => (
          <li key={key}>
            <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
            <TextLink href={routes[key].href}>{label}</TextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Contributions() {
  return (
    <Section
      className={styles.contributions}
      aria-labelledby="support-the-trust"
    >
      <PageContainer
        className={`${styles.content} ${styles.contributionInner}`}
      >
        <div className={styles.prose}>
          <DecorativeDivider />
          <SectionHeading id="support-the-trust">
            {homeContent.donationHeading}
          </SectionHeading>
          <p>{homeContent.donationSummary}</p>
          <p className={styles.serviceStatus}>{homeContent.donationStatus}</p>
        </div>
        <div className={styles.actions}>
          <ButtonLink href={routes.purposes.href} variant="outline">
            {homeContent.donationPurposesLink}
          </ButtonLink>
          <ButtonLink href={routes.donate.href} variant="gold">
            {routes.donate.label}
          </ButtonLink>
        </div>
      </PageContainer>
    </Section>
  );
}

export function BlessingsAndEnquiries() {
  const image = approvedImage(assets.deity);
  return (
    <Section aria-labelledby="blessings">
      <PageContainer>
        <div className={`${styles.content} ${styles.enquiry}`}>
          {image ? (
            <TempleImage
              asset={image}
              sizes="(min-width: 48rem) 33vw, 95vw"
              ratio={4 / 3}
              showCaption
            />
          ) : (
            <div className={styles.enquiryOrnament} aria-hidden="true">
              <Lotus scale="large" />
            </div>
          )}
          <div className={styles.prose}>
            <SectionHeading id="blessings">
              {homeContent.blessingsHeading}
            </SectionHeading>
            <p>{homeContent.blessingsSummary}</p>
            <TextLink href={site.emailHref}>Email the Trust</TextLink>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

export function HomeLocation() {
  return (
    <Section className={styles.locationBand} aria-labelledby="home-location">
      <PageContainer className={`${styles.content} ${styles.editorialGrid}`}>
        <div className={styles.prose}>
          <DecorativeDivider />
          <SectionHeading id="home-location">
            {homeContent.visitHeading}
          </SectionHeading>
          <p>{homeContent.visitSummary}</p>
          <TextLink href={routes.visit.href}>{routes.visit.label}</TextLink>
        </div>
        <div className={styles.servicePanel}>
          <h3>{routes.location.label}</h3>
          <ContactDetails />
          <LocationMap />
        </div>
      </PageContainer>
    </Section>
  );
}
