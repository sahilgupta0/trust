import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/content/faqs";
import { faqPageSchema } from "@/lib/schema";
import styles from "./services.module.css";

export function FrequentlyAskedQuestions() {
  return (
    <>
      <JsonLd data={faqPageSchema(faqs)} />
      <div className={styles.accordion}>
        {faqs.map(({ question, answer }) => (
          <details key={question} name="temple-faq">
            <summary>
              <span>{question}</span>
              <ChevronDown className={styles.faqIndicator} aria-hidden="true" />
            </summary>
            <p className={styles.answer}>{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
