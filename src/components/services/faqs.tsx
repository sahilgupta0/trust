import { ChevronDown } from "lucide-react";
import { TextLink } from "@/components/ui/links";
import { routes } from "@/config/navigation";
import { faqGroups } from "@/content/faqs";
import { ServiceSection } from "./service-layout";
import styles from "./services.module.css";

export function FrequentlyAskedQuestions() {
  return (
    <div className={styles.faqLayout}>
      <nav aria-labelledby="faq-topics" className={styles.panel}>
        <h2 id="faq-topics">Browse by Topic</h2>
        <ul className={styles.topicLinks}>
          {faqGroups.map(({ id, heading }) => (
            <li key={id}>
              <a href={`#faq-${id}`}>{heading}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.faqGroups}>
        {faqGroups.map(({ id, heading, entries }) => (
          <ServiceSection key={id} id={`faq-${id}`} heading={heading}>
            <div className={styles.accordion}>
              {entries.map(({ question, answer, route, linkLabel }) => (
                <details key={question}>
                  <summary>
                    <span>{question}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <div className={styles.answer}>
                    <p>{answer}</p>
                    <TextLink href={routes[route].href}>
                      {linkLabel ?? routes[route].label}
                    </TextLink>
                  </div>
                </details>
              ))}
            </div>
          </ServiceSection>
        ))}
      </div>
    </div>
  );
}
