import { fileSize, type PublicFile } from "@/lib/publication-files";
import styles from "./editorial.module.css";

export function FileInfo({ file }: { file: PublicFile }) {
  return (
    <span className={styles.date}>
      {file.label} · {fileSize(file.bytes)}
    </span>
  );
}

export function FileLinks({
  file,
  title,
}: {
  file: PublicFile;
  title: string;
}) {
  if (file.kind === "audio" && !file.downloadable) return null;
  return (
    <div className={styles.linkRow}>
      {file.kind === "document" && (
        <a href={file.src} aria-label={`View document: ${title}`}>
          View document
        </a>
      )}
      {file.downloadable && (
        <a href={file.src} download aria-label={`Download: ${title}`}>
          Download
        </a>
      )}
    </div>
  );
}
