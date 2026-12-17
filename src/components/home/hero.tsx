import { ArrowRight } from "lucide-react";
import { OrnamentedBanner } from "@/components/layout/ornamented-banner";
import { PageContainer } from "@/components/layout/page-layout";
import { ButtonLink } from "@/components/ui/links";
import { DecorativeDivider, Lotus } from "@/components/ui/ornament";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { getHeroSlides, homeContent } from "@/content/home";
import { HeroCarousel } from "./hero-carousel";
import styles from "./home.module.css";

function WelcomeHeading() {
  return (
    <>
      <div className={styles.heroOrnament}>
        <Lotus />
      </div>
      <p lang="hi" className={styles.invocation}>
        {site.greeting}
      </p>
      <h1 id="welcome-heading" className={styles.title}>
        <span className={styles.displayTitle}>{site.displayName}</span>{" "}
        <span className={styles.trustSubtitle}>{site.name}</span>
      </h1>
      <div className={styles.heroDivider}>
        <DecorativeDivider />
      </div>
      <p className={styles.heroSummary}>{homeContent.heroSummary}</p>
      <div className={styles.actions}>
        <ButtonLink href={routes.visit.href} variant="gold">
          {routes.visit.label}
          <ArrowRight size={17} aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href={routes.peeth.href} variant="outline">
          {homeContent.exploreLabel}
        </ButtonLink>
      </div>
    </>
  );
}

export function HomeHero() {
  const slides = getHeroSlides();
  if (slides.length === 0) {
    return (
      <OrnamentedBanner labelledBy="welcome-heading">
        <WelcomeHeading />
      </OrnamentedBanner>
    );
  }

  return (
    <section aria-labelledby="welcome-heading" className={styles.photoHero}>
      <HeroCarousel slides={slides} />
      <PageContainer className={styles.photoIntro}>
        <WelcomeHeading />
      </PageContainer>
    </section>
  );
}
