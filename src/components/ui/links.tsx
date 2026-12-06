import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import styles from "./links.module.css";

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: "primary" | "gold" | "outline";
};

export function ButtonLink({ variant = "primary", ...props }: ButtonLinkProps) {
  return <Link className={`${styles.button} ${styles[variant]}`} {...props} />;
}

type TextLinkProps = Omit<ComponentProps<typeof Link>, "className">;

export function TextLink({ children, ...props }: TextLinkProps) {
  return (
    <Link className={styles.textLink} {...props}>
      {children} <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}
