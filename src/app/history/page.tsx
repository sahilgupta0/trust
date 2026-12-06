import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/institution/institutional-page";
import { SectionHeading } from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import {
  historyReferences,
  historySections,
  historySummary,
} from "@/content/history";
import styles from "@/components/institution/institution.module.css";

export const metadata: Metadata = {
  title: routes.history.label,
  description: historySummary,
};

export default function HistoryPage() {
  const photograph = approvedImage(assets.historicalTemple);
  return (
    <InstitutionalPage
      route="history"
      summary={historySummary}
      related={["peeth", "worship", "visit"]}
    >
      <div className={styles.history}>
        <nav aria-label="On this page" className={styles.contents}>
          <SectionHeading>On This Page</SectionHeading>
          <ul>
            {historySections.map(({ id, heading }) => (
              <li key={id}>
                <a href={`#${id}`}>{heading}</a>
              </li>
            ))}
            {photograph && (
              <li>
                <a href="#historical-photographs">Historical photographs</a>
              </li>
            )}
            <li>
              <a href="#references">Sources and further reading</a>
            </li>
          </ul>
        </nav>
        <article className={styles.article}>
          {historySections.map(({ id, heading, paragraphs }) => (
            <section key={id} aria-labelledby={id}>
              <SectionHeading id={id}>{heading}</SectionHeading>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          {photograph && (
            <section aria-labelledby="historical-photographs">
              <SectionHeading id="historical-photographs">
                Historical Photographs
              </SectionHeading>
              <TempleImage
                asset={photograph}
                sizes="(min-width: 64rem) 60vw, 95vw"
                showCaption
              />
            </section>
          )}
          <section aria-labelledby="references" className={styles.references}>
            <SectionHeading id="references">
              Sources and Further Reading
            </SectionHeading>
            <ul>
              {historyReferences.map(({ href, title }) => (
                <li key={href}>
                  <a href={href}>{title}</a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </InstitutionalPage>
  );
}
