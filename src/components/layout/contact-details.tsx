import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import styles from "./contact-details.module.css";

type ContactDetailsProps = {
  registration?: boolean;
  identity?: boolean;
  office?: boolean;
};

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

export function ContactDetails({
  registration = false,
  identity = false,
  office = false,
}: ContactDetailsProps) {
  const { phone, officeHours } = site.visitorContact;
  return (
    <div className={styles.details}>
      {identity && <p className={styles.name}>{site.name}</p>}
      {registration && <TrustRegistration />}
      <address>{site.address}</address>
      <a href={site.emailHref}>{site.email}</a>
      {office && phone && <a href={`tel:${phone.dial}`}>{phone.display}</a>}
      {office && officeHours && <p>Office hours: {officeHours}</p>}
    </div>
  );
}

export function LocationMap() {
  return (
    <a className={styles.mapLink} href={site.mapSearchUrl}>
      <MapPin size={19} aria-hidden="true" />
      {site.mapLocation.pin
        ? "View verified pin on map"
        : "Search address on map"}
    </a>
  );
}
