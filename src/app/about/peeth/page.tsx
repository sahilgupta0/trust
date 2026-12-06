import type { Metadata } from "next";
import { InstitutionalPage } from "@/components/institution/institutional-page";
import { SectionHeading } from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { DecorativeDivider } from "@/components/ui/ornament";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import { institution } from "@/content/institution";
import styles from "@/components/institution/institution.module.css";

export const metadata: Metadata = {
  title: routes.peeth.label,
  description: institution.peeth.summary,
};

export default function PeethPage() {
  const photo = approvedImage(assets.temple) ?? approvedImage(assets.deity);
  return (
    <InstitutionalPage
      route="peeth"
      summary={institution.peeth.summary}
      related={["history", "worship", "visit"]}
    >
      <div className={photo ? styles.previewGrid : undefined}>
        <article className={styles.article}>
          <section aria-labelledby="presiding-deity">
            <DecorativeDivider />
            <SectionHeading id="presiding-deity">
              Maa Bhramari Devi
            </SectionHeading>
            <p>{institution.peeth.deity}</p>
          </section>
          <section aria-labelledby="temple-setting">
            <SectionHeading id="temple-setting">
              The Temple at Bodaganj
            </SectionHeading>
            <p>{institution.peeth.setting}</p>
          </section>
          <section aria-labelledby="puja-traditions">
            <SectionHeading id="puja-traditions">
              Worship and Local Traditions
            </SectionHeading>
            <p>{institution.peeth.worship}</p>
          </section>
        </article>
        {photo && (
          <TempleImage
            asset={photo}
            sizes="(min-width: 48rem) 42vw, 95vw"
            showCaption
          />
        )}
      </div>
    </InstitutionalPage>
  );
}
