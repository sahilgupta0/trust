import Link from "next/link";
import { routes, utilityNavigation } from "@/config/navigation";
import { site } from "@/config/site";
import { socialLinks } from "@/config/social";
import { PageContainer } from "./page-layout";
import styles from "./site-header.module.css";

export function UtilityBar() {
  return (
    <div className={styles.utility}>
      <PageContainer className={styles.utilityInner}>
        <span lang="hi" className={styles.greeting}>
          {site.greeting}
        </span>
        <nav aria-label="Visitor shortcuts">
          {utilityNavigation.map((key) => (
            <Link key={key} href={routes[key].href}>
              {routes[key].label}
            </Link>
          ))}
          {socialLinks.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </PageContainer>
    </div>
  );
}
