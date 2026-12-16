import type { PublicPhotograph } from "@/content/media";
import styles from "./photo-credits.module.css";

export function PhotoCredits({
  photos,
}: {
  photos: readonly PublicPhotograph[];
}) {
  const credits = photos.flatMap(({ id, image }) => {
    const { attribution, caption, copyright } = image;
    return attribution ? [{ id, caption, copyright, ...attribution }] : [];
  });
  if (!credits.length) return null;

  return (
    <details className={styles.credits}>
      <summary>Photo credits</summary>
      <p className={styles.note}>Photos are optimized for the web.</p>
      <dl className={styles.entries}>
        {credits.map(
          ({
            id,
            caption,
            copyright,
            source,
            sourceHome,
            sourceUrl,
            license,
            licenseUrl,
          }) => (
            <div key={id}>
              <dt>{caption}</dt>
              <dd>
                {copyright}
                {" · "}
                {sourceHome && (
                  <>
                    <a href={sourceHome}>{source}</a>
                    {" · "}
                  </>
                )}
                <a
                  href={sourceUrl}
                  aria-label={`${sourceHome ? "Original photo" : source} for ${caption}`}
                >
                  {sourceHome ? "Original photo" : source}
                </a>
                {" · "}
                <a href={licenseUrl}>{license}</a>
              </dd>
            </div>
          ),
        )}
      </dl>
    </details>
  );
}
