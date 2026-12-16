import Link from "next/link";
import { TempleImage } from "@/components/media/temple-image";
import { approvedImage, assets } from "@/config/assets";
import type { ContentBlock, InlineText } from "@/content/blocks";
import { getPublicFile } from "@/lib/publication-files";
import { FileInfo, FileLinks } from "./file-links";
import styles from "./editorial.module.css";

function Inline({ item }: { item: InlineText }) {
  if (typeof item === "string") return item;
  if ("href" in item) return <Link href={item.href}>{item.text}</Link>;
  if (item.emphasis === "strong") return <strong>{item.text}</strong>;
  return <em>{item.text}</em>;
}

function RichBlock({ block }: { block: ContentBlock }) {
  switch (block.kind) {
    case "heading":
      return <h2>{block.title}</h2>;
    case "paragraph":
      return (
        <p>
          {block.text.map((item, index) => (
            <Inline key={index} item={item} />
          ))}
        </p>
      );
    case "list":
      return (
        <ul className={styles.bullets}>
          {block.items.map((items, index) => (
            <li key={index}>
              {items.map((item, part) => (
                <Inline key={part} item={item} />
              ))}
            </li>
          ))}
        </ul>
      );
    case "image": {
      const image = approvedImage(assets[block.asset]);
      return image ? (
        <TempleImage
          asset={image}
          sizes="(min-width: 48rem) 48rem, 95vw"
          showCaption
        />
      ) : null;
    }
    case "table":
      return (
        <div
          className={styles.tableWrap}
          tabIndex={0}
          role="region"
          aria-label={block.caption}
        >
          <table>
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.headers.map((header, index) => (
                  <th scope="col" key={index}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, index) => (
                <tr key={index}>
                  {row.map((cell, column) =>
                    column === 0 ? (
                      <th scope="row" key={column}>
                        {cell}
                      </th>
                    ) : (
                      <td key={column}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "file": {
      const file = getPublicFile(block.file, "document");
      return file ? (
        <div className={styles.inlineFile}>
          <p>
            {block.label} <FileInfo file={file} />
          </p>
          <FileLinks file={file} title={block.label} />
        </div>
      ) : null;
    }
  }
}

export function RichContent({ blocks }: { blocks: readonly ContentBlock[] }) {
  return (
    <div className={styles.rich}>
      {blocks.map((block, index) => (
        <RichBlock key={index} block={block} />
      ))}
    </div>
  );
}
