import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import styles from "./contact-details.module.css";

export function TrustRegistration() {
  return (
    <dl className={styles.registration}>
      <div>
        <dt>Trust registration no.</dt>
        <dd>{site.registrationNumber}</dd>
      </div>
      <div>
        <dt>Trust established</dt>
        <dd>{site.established}</dd>
      </div>
    </dl>
  );
}

export function ContactDetails() {
  const { phone, officeHours } = site.visitorContact;
  return (
    <div className={styles.details}>
      <address>{site.address}</address>
      <a href={site.emailHref}>{site.email}</a>
      {phone && <a href={`tel:${phone.dial}`}>{phone.display}</a>}
      {officeHours && <p>Office hours {officeHours}</p>}
    </div>
  );
}

export function LocationMap() {
  return (
    <a
      className={styles.mapLink}
      href={site.mapSearchUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Temple on Google Maps (opens in a new tab)"
    >
      <MapPin size={19} aria-hidden="true" />
      Temple on Google Maps
    </a>
  );
}
