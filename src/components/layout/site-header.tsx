import Link from "next/link";
import { MapPin } from "lucide-react";
import { MainNavigation } from "@/components/navigation/main-navigation";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { BrandMark } from "./brand-mark";
import { PageContainer } from "./page-layout";
import { UtilityBar } from "./utility-bar";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header>
      <UtilityBar />
      <div className={styles.brandBand}>
        <PageContainer className={styles.brandRow}>
          <Link href={routes.home.href} className={styles.identity}>
            <BrandMark />
            <span>
              <span className={styles.name}>{site.name}</span>
              <span className={styles.locality}>
                <MapPin size={15} aria-hidden="true" />
                {site.locality}
              </span>
            </span>
          </Link>
          <p lang="hi" className={styles.motto}>
            {site.motto}
          </p>
        </PageContainer>
      </div>
      <MainNavigation />
    </header>
  );
}
