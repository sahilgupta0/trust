import { SectionHeading } from "@/components/layout/page-layout";
import { institution, trustProfile } from "@/content/institution";
import styles from "./institution.module.css";

export function TrustPurpose() {
  const { mission, vision, objectives } = trustProfile;
  return (
    <section aria-labelledby="trust-purpose">
      <SectionHeading id="trust-purpose">
        Mission, Vision and Objectives
      </SectionHeading>
      {mission || vision || objectives?.length ? (
        <div className={styles.stack}>
          {mission && (
            <div>
              <h3>Mission</h3>
              <p>{mission}</p>
            </div>
          )}
          {vision && (
            <div>
              <h3>Vision</h3>
              <p>{vision}</p>
            </div>
          )}
          {!!objectives?.length && (
            <div>
              <h3>Objectives</h3>
              <ul>
                {objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p>{institution.trust.purposePending}</p>
      )}
    </section>
  );
}
