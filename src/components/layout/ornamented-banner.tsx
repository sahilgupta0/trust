import type { ReactNode } from "react";
import { Lotus } from "@/components/ui/ornament";
import { PageContainer } from "./page-layout";
import styles from "./ornamented-banner.module.css";

type OrnamentedBannerProps = { children: ReactNode; labelledBy: string };

export function OrnamentedBanner({
  children,
  labelledBy,
}: OrnamentedBannerProps) {
  return (
    <section className={styles.banner} aria-labelledby={labelledBy}>
      <div aria-hidden="true" className={styles.artwork}>
        <div className={styles.frame} />
        <div className={styles.arch} />
        <span className={styles.leftLotus}>
          <Lotus scale="large" />
        </span>
        <span className={styles.rightLotus}>
          <Lotus scale="large" />
        </span>
      </div>
      <PageContainer className={styles.content}>{children}</PageContainer>
    </section>
  );
}
