import { TempleImage } from "@/components/media/temple-image";
import { approvedImage, assets } from "@/config/assets";
import {
  approvedDonationMethods,
  approvedDonationPurposes,
  donationInformation,
} from "@/content/donations";
import { ServiceNotice, ServiceSection } from "./service-layout";
import styles from "./services.module.css";

export function DonationHome() {
  return (
    <>
      <ServiceSection
        id="voluntary-contributions"
        heading="Voluntary Contributions"
      >
        <p>{donationInformation.voluntary}</p>
        {approvedDonationPurposes.length > 0 && (
          <ul className={styles.records}>
            {approvedDonationPurposes.map(
              ({ id, name, purpose, description, image }) => {
                const photo = image && approvedImage(assets[image]);
                return (
                  <li className={styles.panel} key={id}>
                    {photo && (
                      <TempleImage
                        asset={photo}
                        sizes="(min-width: 48rem) 24rem, 90vw"
                        ratio={4 / 3}
                        showCaption
                      />
                    )}
                    <h3>{name}</h3>
                    <p className={styles.secondary}>{purpose}</p>
                    <p>{description}</p>
                  </li>
                );
              },
            )}
          </ul>
        )}
      </ServiceSection>
      <ServiceSection id="donation-methods" heading="Payment Methods">
        <ServiceNotice>
          <p>
            <strong>{donationInformation.onlineUnavailable}</strong>
          </p>
        </ServiceNotice>
        {approvedDonationMethods.length > 0 ? (
          <ul className={styles.bullets}>
            {approvedDonationMethods.map((method) => (
              <li key={method}>{method}</li>
            ))}
          </ul>
        ) : (
          <p>{donationInformation.paymentUnavailable}</p>
        )}
      </ServiceSection>
    </>
  );
}
