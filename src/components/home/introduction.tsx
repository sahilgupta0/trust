import { Clock3 } from "lucide-react";
import { TrustRegistration } from "@/components/layout/contact-details";
import {
  PageContainer,
  Section,
  SectionHeading,
} from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { TextLink } from "@/components/ui/links";
import { DecorativeDivider, Lotus } from "@/components/ui/ornament";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { trisrotaTradition } from "@/content/history";
import { homeContent } from "@/content/home";
import { institution, trustProfile } from "@/content/institution";
import { approvedWorshipSchedule, weeklyPujaSummary } from "@/content/worship";
import styles from "./home.module.css";

export function WelcomeSection() {
  const image = approvedImage(assets.temple) ?? approvedImage(assets.deity);
  return (
    <Section aria-labelledby="welcome-peeth">
      <PageContainer className={`${styles.content} ${styles.welcome}`}>
        {image ? (
          <TempleImage
            asset={image}
            sizes="(min-width: 48rem) 45vw, 95vw"
            ratio={4 / 3}
            showCaption
          />
        ) : (
          <aside
            className={styles.traditionPanel}
            aria-label="The Trisrota tradition"
          >
            <Lotus scale="large" />
            <p>{trisrotaTradition}</p>
            <DecorativeDivider />
          </aside>
        )}
        <div className={styles.prose}>
          <DecorativeDivider />
          <SectionHeading id="welcome-peeth">
            {homeContent.welcomeHeading}
          </SectionHeading>
          {institution.welcome.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <TextLink href={routes.history.href}>{routes.history.label}</TextLink>
        </div>
      </PageContainer>
    </Section>
  );
}

export function DailyWorship() {
  return (
    <Section className={styles.worshipBand} aria-labelledby="daily-worship">
      <PageContainer className={`${styles.content} ${styles.editorialGrid}`}>
        <div className={styles.prose}>
          <DecorativeDivider />
          <SectionHeading id="daily-worship">
            {homeContent.worshipHeading}
          </SectionHeading>
          <p>{weeklyPujaSummary}</p>
          <TextLink href={routes.pujas.href}>Puja and seva schedule</TextLink>
        </div>
        <div className={styles.servicePanel}>
          <Clock3 size={27} strokeWidth={1.5} aria-hidden="true" />
          <h3>{routes.timings.label}</h3>
          <dl className={styles.timings}>
            {approvedWorshipSchedule.daily.map(({ id, observance, hours }) => (
              <div key={id}>
                <dt>{observance}</dt>
                <dd>{hours} IST</dd>
              </div>
            ))}
          </dl>
          <TextLink href={routes.timings.href}>
            {homeContent.timingLink}
          </TextLink>
        </div>
      </PageContainer>
    </Section>
  );
}

export function AboutTrustSection() {
  const logo = approvedImage(assets.logo);
  return (
    <Section aria-labelledby="home-trust">
      <PageContainer className={`${styles.content} ${styles.trustGrid}`}>
        <div className={styles.prose}>
          <DecorativeDivider />
          <SectionHeading id="home-trust">{routes.trust.label}</SectionHeading>
          <p className={styles.trustName}>{site.name}</p>
          {trustProfile.mission && <p>{trustProfile.mission}</p>}
          <TextLink href={routes.trust.href}>{routes.trust.label}</TextLink>
        </div>
        <div className={styles.registration}>
          {logo && (
            <div className={styles.logo}>
              <TempleImage asset={logo} sizes="72px" fit="contain" />
            </div>
          )}
          <TrustRegistration />
        </div>
      </PageContainer>
    </Section>
  );
}
