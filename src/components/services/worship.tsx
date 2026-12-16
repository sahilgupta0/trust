import { TempleImage } from "@/components/media/temple-image";
import { TextLink } from "@/components/ui/links";
import { approvedImage, assets } from "@/config/assets";
import { readableDate } from "@/content/publication";
import {
  approvedPujas,
  approvedWorshipSchedule,
  maghPurnimaReport,
  pujaObservances,
  pujaParticipationAdvice,
  worshipTimingAdvisory,
} from "@/content/worship";
import { ServiceFacts, ServiceSection } from "./service-layout";
import styles from "./services.module.css";

export function DarshanTimings() {
  const { daily, exceptions, updatedOn } = approvedWorshipSchedule;

  return (
    <>
      <ServiceSection id="daily-darshan" heading="Daily Darshan and Worship">
        <table className={styles.table}>
          <caption>Regular temple timetable</caption>
          <thead>
            <tr>
              <th scope="col">Observance</th>
              <th scope="col">Local Time</th>
            </tr>
          </thead>
          <tbody>
            {daily.map(({ id, observance, hours }) => (
              <tr key={id}>
                <th scope="row">{observance}</th>
                <td>{hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ServiceSection>
      <ServiceSection id="festival-timings" heading="Festival Visits">
        {exceptions.length > 0 ? (
          <table className={styles.table}>
            <caption>Dated changes to the regular timetable</caption>
            <thead>
              <tr>
                <th scope="col">Observance</th>
                <th scope="col">Date</th>
                <th scope="col">Local Time</th>
              </tr>
            </thead>
            <tbody>
              {exceptions.map(({ id, observance, hours, startsOn, endsOn }) => (
                <tr key={id}>
                  <th scope="row">{observance}</th>
                  <td>
                    <time dateTime={startsOn}>{readableDate(startsOn)}</time>
                    {endsOn && endsOn !== startsOn && (
                      <>
                        {" "}
                        to <time dateTime={endsOn}>{readableDate(endsOn)}</time>
                      </>
                    )}
                  </td>
                  <td>{hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        <p>{worshipTimingAdvisory}</p>
        {updatedOn && (
          <p className={styles.secondary}>
            Last updated{" "}
            <time dateTime={updatedOn}>{readableDate(updatedOn)}</time>
          </p>
        )}
      </ServiceSection>
    </>
  );
}

export function PujaDirectory() {
  return (
    <>
      <ServiceSection
        id="puja-observances"
        heading="When Puja and Seva Take Place"
      >
        <ServiceFacts
          entries={pujaObservances.map(({ occasion, description }) => [
            occasion,
            description,
          ])}
        />
      </ServiceSection>
      <ServiceSection id="magh-purnima" heading="Magh Purnima in Bodaganj">
        <p>
          {maghPurnimaReport.description}{" "}
          <TextLink href={maghPurnimaReport.source.href}>
            {maghPurnimaReport.source.label}
          </TextLink>
        </p>
      </ServiceSection>
      {approvedPujas.length > 0 && (
        <ServiceSection id="puja-offerings" heading="Puja Offerings">
          <ul className={styles.records}>
            {approvedPujas.map((puja) => {
              const image = puja.image && approvedImage(assets[puja.image]);
              return (
                <li className={styles.panel} key={puja.id}>
                  {image && (
                    <TempleImage
                      asset={image}
                      sizes="(min-width: 48rem) 24rem, 90vw"
                      ratio={4 / 3}
                      showCaption
                    />
                  )}
                  <h3>{puja.name}</h3>
                  <p>{puja.description}</p>
                  <ServiceFacts
                    entries={[
                      ["Significance", puja.significance],
                      ["Duration", puja.duration],
                      ["Availability", puja.availability],
                      ["Contribution", puja.contribution],
                      ["Instructions", puja.instructions],
                      ["Materials", puja.materials?.join(", ")],
                    ]}
                  />
                  {puja.enquiryInstructions && (
                    <p>{puja.enquiryInstructions}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </ServiceSection>
      )}
      <ServiceSection id="puja-preparation" heading="Planning to Take Part">
        <p>{pujaParticipationAdvice}</p>
      </ServiceSection>
    </>
  );
}
