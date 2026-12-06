import Link from "next/link";
import { footerNavigation, footerPolicies, routes } from "@/config/navigation";
import { site } from "@/config/site";
import { socialLinks } from "@/config/social";
import { BrandMark } from "./brand-mark";
import { ContactDetails, LocationMap } from "./contact-details";
import { PageContainer } from "./page-layout";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const year = new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    timeZone: site.timezone,
  }).format(new Date());

  return (
    <footer className={styles.footer}>
      <PageContainer className={styles.columns}>
        <div className={styles.identity}>
          <BrandMark />
          <p className={styles.name}>{site.name}</p>
          <p className={styles.registration}>
            Trust registration no. {site.registrationNumber}
          </p>
          <p lang="hi" className={styles.motto}>
            {site.motto}
          </p>
        </div>
        {footerNavigation.map((group) => (
          <nav
            aria-label={group.label}
            className={styles.group}
            key={group.label}
          >
            <h2>{group.label}</h2>
            <ul>
              {group.routes.map((key) => (
                <li key={key}>
                  <Link href={routes[key].href}>{routes[key].label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className={styles.group}>
          <h2>
            <Link href={routes.contact.href}>{routes.contact.label}</Link>
          </h2>
          <ContactDetails />
          <LocationMap />
          {socialLinks.length > 0 && (
            <ul aria-label="Official social media">
              {socialLinks.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PageContainer>
      <div className={styles.bottom}>
        <PageContainer className={styles.bottomInner}>
          <small>
            © {year} {site.name}
          </small>
          <nav aria-label="Policies">
            <ul>
              {footerPolicies.map((key) => (
                <li key={key}>
                  <Link href={routes[key].href}>{routes[key].label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </PageContainer>
      </div>
    </footer>
  );
}
