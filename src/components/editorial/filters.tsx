import Link from "next/link";
import { queryHref } from "@/content/media-index";
import styles from "./editorial.module.css";

type FilterLinksProps = {
  path: string;
  categories: Record<string, string>;
  selected?: string;
  label: string;
};

export function FilterLinks({
  path,
  categories,
  selected,
  label,
}: FilterLinksProps) {
  return (
    <nav aria-label={label}>
      <ul className={styles.filterLinks}>
        <li>
          <Link
            href={path}
            aria-current={selected === undefined ? "page" : undefined}
          >
            All categories
          </Link>
        </li>
        {Object.entries(categories).map(([key, text]) => (
          <li key={key}>
            <Link
              href={queryHref(path, { category: key })}
              aria-current={selected === key ? "page" : undefined}
            >
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
