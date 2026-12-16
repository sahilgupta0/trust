import { LocationMap } from "@/components/layout/contact-details";
import { TempleImage } from "@/components/media/temple-image";
import { ButtonLink, TextLink } from "@/components/ui/links";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import { getDirectionsUrl, site } from "@/config/site";
import {
  approvedAccommodation,
  approvedTempleRules,
  bodaganjVisit,
  generalVisitorGuidance,
  travelModes,
  verifiedVisitorFacilities,
  visitorInformation,
} from "@/content/visit";
import { templeHoursSummary } from "@/content/worship";
import { ServiceFacts, ServiceSection } from "./service-layout";
import styles from "./services.module.css";

export function PilgrimGuide() {
  return (
    <>
      <ServiceSection id="pilgrim-guide" heading="Pilgrim Guide">
        <p>
          {templeHoursSummary} {visitorInformation.festivalAdvice}
        </p>
        <div className={styles.actions}>
          <ButtonLink href="#travel-options">How to Reach</ButtonLink>
          <TextLink href={routes.pujas.href}>Puja and seva schedule</TextLink>
        </div>
      </ServiceSection>
      <TravelInformation />
      <ServiceSection id="visitor-guidelines" heading="Visitor Guidelines">
        <ServiceFacts
          entries={generalVisitorGuidance.map(({ title, advice }) => [
            title,
            advice,
          ])}
        />
        {approvedTempleRules.length > 0 && (
          <ul className={styles.bullets}>
            {approvedTempleRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        )}
      </ServiceSection>
      <ServiceSection
        id="access-and-facilities"
        heading="Accessibility and Facilities"
      >
        {verifiedVisitorFacilities.length > 0 ? (
          <ul className={styles.bullets}>
            {verifiedVisitorFacilities.map((facility) => (
              <li key={facility}>{facility}</li>
            ))}
          </ul>
        ) : (
          <p>{visitorInformation.facilitiesAdvice}</p>
        )}
      </ServiceSection>
      <BhaktNiwas />
      <ServiceSection
        id="nearby-pilgrimage"
        heading="Visiting Jalpesh Shiva Temple"
      >
        <p>
          {bodaganjVisit.nearbyPilgrimage}{" "}
          <TextLink href={bodaganjVisit.itinerary.href}>
            {bodaganjVisit.itinerary.label}
          </TextLink>
        </p>
      </ServiceSection>
    </>
  );
}

function TravelInformation() {
  return (
    <>
      <ServiceSection id="temple-location" heading="Temple Location">
        <p>
          {bodaganjVisit.destination}{" "}
          <TextLink href={bodaganjVisit.source.href}>
            {bodaganjVisit.source.label}
          </TextLink>
        </p>
        <div className={styles.panel}>
          <h3>Find the Temple in Google Maps</h3>
          <p>
            Search for <strong>{site.mapLocation.plusCode}</strong> in Maps or
            share it with your driver.
          </p>
          <div className={styles.actions}>
            <ButtonLink
              href={getDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="map-tab-note"
            >
              Get Directions
            </ButtonLink>
            <LocationMap />
          </div>
          <p id="map-tab-note" className={styles.secondary}>
            Map links open in a new tab.
          </p>
        </div>
      </ServiceSection>
      <ServiceSection id="travel-options" heading="Travel by Road, Rail or Air">
        <dl className={styles.facts}>
          {travelModes.map(({ id, title, text, origins, source }) => (
            <div key={id}>
              <dt>{title}</dt>
              <dd>
                <p>{text}</p>
                <ul className={styles.inlineList}>
                  {origins.map(({ label, place }) => (
                    <li key={place}>
                      <TextLink
                        href={getDirectionsUrl(place)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-describedby="map-tab-note"
                      >
                        Directions from {label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
                <p className={styles.secondary}>
                  <TextLink href={source.href}>{source.label}</TextLink>
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </ServiceSection>
    </>
  );
}

function BhaktNiwas() {
  const {
    available,
    rooms,
    facilities,
    arrival,
    departure,
    guidelines,
    photos,
  } = approvedAccommodation;
  const approvedPhotos = (photos ?? []).flatMap((key) => {
    const image = approvedImage(assets[key]);
    return image ? [image] : [];
  });

  return (
    <ServiceSection id="bhakt-niwas" heading="Bhakt Niwas">
      <p>{visitorInformation.accommodationAdvice}</p>
      {available === true && (
        <>
          {rooms?.length ? (
            <table className={styles.table}>
              <caption>Approved room categories and tariffs</caption>
              <thead>
                <tr>
                  <th scope="col">Room Type</th>
                  <th scope="col">Details</th>
                  <th scope="col">Tariff</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map(({ category, description, tariff }) => (
                  <tr key={category}>
                    <th scope="row">{category}</th>
                    <td>{description ?? "Ask the Trust"}</td>
                    <td>{tariff ?? "Ask the Trust"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
          <ServiceFacts
            entries={[
              ["Check-in", arrival],
              ["Check-out", departure],
            ]}
          />
          {facilities?.length ? (
            <div>
              <h3>Facilities</h3>
              <ul className={styles.bullets}>
                {facilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {guidelines?.length ? (
            <div>
              <h3>Stay Guidelines</h3>
              <ul className={styles.bullets}>
                {guidelines.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {approvedPhotos.length > 0 && (
            <ul className={styles.records}>
              {approvedPhotos.map((image) => (
                <li key={image.src}>
                  <TempleImage
                    asset={image}
                    sizes="(min-width: 48rem) 35vw, 90vw"
                    ratio={4 / 3}
                    showCaption
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </ServiceSection>
  );
}
