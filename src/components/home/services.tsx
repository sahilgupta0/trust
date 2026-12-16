import {
  PageContainer,
  Section,
  SectionHeading,
} from "@/components/layout/page-layout";
import { ButtonLink } from "@/components/ui/links";
import { DecorativeDivider } from "@/components/ui/ornament";
import { routes } from "@/config/navigation";
import { donationInformation } from "@/content/donations";
import { homeContent } from "@/content/home";
import styles from "./home.module.css";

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
          <p className={styles.serviceStatus}>
            {donationInformation.onlineUnavailable}
          </p>
        </div>
        <div className={styles.actions}>
          <ButtonLink href={routes.donations.href} variant="gold">
            {routes.donations.label}
          </ButtonLink>
        </div>
      </PageContainer>
    </Section>
  );
}

