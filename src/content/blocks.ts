import type { assets } from "@/config/assets";
import type { PublicContentHref } from "@/config/navigation";

export type InlineText =
  | string
  | { text: string; emphasis: "strong" | "emphasis" }
  | { text: string; href: PublicContentHref };

export type ContentBlock =
  | { kind: "heading"; title: string }
  | { kind: "paragraph"; text: readonly InlineText[] }
  | { kind: "list"; items: readonly (readonly InlineText[])[] }
  | { kind: "image"; asset: keyof typeof assets }
  | {
      kind: "table";
      caption: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | { kind: "file"; file: string; label: string };
