import styles from "./ornament.module.css";

type LotusProps = { scale?: "standard" | "large" };

export function Lotus({ scale = "standard" }: LotusProps) {
  return (
    <span aria-hidden="true" className={`${styles.lotus} ${styles[scale]}`}>
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

export function DecorativeDivider() {
  return (
    <div aria-hidden="true" className={styles.divider}>
      <span />
    </div>
  );
}
