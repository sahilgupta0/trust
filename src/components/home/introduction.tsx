import {
  CalendarDays,
  Clock3,
  HandHeart,
  Mail,
  MapPin,
  Flame,
} from "lucide-react";
import Link from "next/link";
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
import { homeContent, homeShortcuts } from "@/content/home";
import { institution, trustProfile } from "@/content/institution";
import { approvedWorshipTimings, worshipPages } from "@/content/worship";
import styles from "./home.module.css";

const icons = {
  timings: Clock3,
  worship: Flame,
  donate: HandHeart,
  visit: MapPin,
  events: CalendarDays,
  contact: Mail,
};

export function QuickActions() {
  return (
    <nav aria-label="Essential visit information" className={styles.shortcuts}>
      <PageContainer>
        <ul>
          {homeShortcuts.map((item) => {
            const Icon = icons[item.route];
            const route = routes[item.route];
            return (
              <li key={item.route}>
                <Link href={route.href}>
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                  {"label" in item ? item.label : route.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </PageContainer>
    </nav>
  );
}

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
          <p>{homeContent.worshipAdvisory}</p>
          <TextLink href={routes.timings.href}>
            {homeContent.timingLink}
          </TextLink>
        </div>
        <div className={styles.servicePanel}>
          <Clock3 size={27} strokeWidth={1.5} aria-hidden="true" />
          <h3>{routes.timings.label}</h3>
          {approvedWorshipTimings.length > 0 ? (
            <dl className={styles.timings}>
              {approvedWorshipTimings.map(({ observance, hours }) => (
                <div key={observance}>
                  <dt>{observance}</dt>
                  <dd>{hours}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <>
              <p>{worshipPages.timings.notice}</p>
              <TextLink href={routes.contact.href}>
                {routes.contact.label}
              </TextLink>
            </>
          )}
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
