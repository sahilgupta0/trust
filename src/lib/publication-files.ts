import { realpathSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";
import {
  publicationFiles,
  type PublicationFile,
} from "@/config/publication-files";
import { site } from "@/config/site";

const formats = {
  mp3: { kind: "audio", type: "audio/mpeg", label: "MP3" },
  m4a: { kind: "audio", type: "audio/mp4", label: "M4A" },
  ogg: { kind: "audio", type: "audio/ogg", label: "OGG" },
  wav: { kind: "audio", type: "audio/wav", label: "WAV" },
  pdf: { kind: "document", type: "application/pdf", label: "PDF" },
  txt: { kind: "document", type: "text/plain", label: "TXT" },
} as const;

export function resolvePublicationFile(
  asset: PublicationFile | undefined,
  publicRoot = resolve("public"),
) {
  if (!asset || asset.status !== "approved") return;
  const match =
    /^\/(audio|documents)\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.([a-z0-9]+)$/i.exec(
      asset.src,
    );
  if (!match) return;
  const [, folder, extension] = match;
  if (
    folder !== (asset.kind === "audio" ? "audio" : "documents") ||
    !Object.hasOwn(formats, extension.toLowerCase())
  )
    return;
  const format = formats[extension.toLowerCase() as keyof typeof formats];
  if (format.kind !== asset.kind) return;

  try {
    // Public files ship separately from the server trace.
    const root = realpathSync(/* turbopackIgnore: true */ publicRoot);
    const file = realpathSync(resolve(root, asset.src.slice(1)));
    if (!file.startsWith(resolve(root, folder) + sep)) return;
    const stats = statSync(file);
    if (stats.isFile() && stats.size > 0)
      return { ...asset, ...format, bytes: stats.size };
  } catch (error) {
    if (
      !error ||
      typeof error !== "object" ||
      !("code" in error) ||
      (error.code !== "ENOENT" && error.code !== "ENOTDIR")
    )
      throw error;
  }
}

export type PublicFile = NonNullable<ReturnType<typeof resolvePublicationFile>>;

export function getPublicFile(id: string, kind?: PublicationFile["kind"]) {
  const file = resolvePublicationFile(publicationFiles[id]);
  return file && (!kind || file.kind === kind) ? file : undefined;
}

export function fileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const number = new Intl.NumberFormat(site.locale, {
    maximumFractionDigits: 1,
  });
  if (bytes < 1024 * 1024) return `${number.format(bytes / 1024)} KB`;
  return `${number.format(bytes / (1024 * 1024))} MB`;
}
