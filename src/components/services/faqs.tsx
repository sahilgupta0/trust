import { ChevronDown } from "lucide-react";
import { faqs } from "@/content/faqs";
import styles from "./services.module.css";

export function FrequentlyAskedQuestions() {
  return (
    <div className={styles.accordion}>
      {faqs.map(({ question, answer }) => (
        <details key={question}>
          <summary>
            <span>{question}</span>
            <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <p className={styles.answer}>{answer}</p>
        </details>
      ))}
    </div>
  );
}
