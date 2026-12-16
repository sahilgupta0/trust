import type { assets } from "@/config/assets";
import type { PageDirectory } from "./page-content";

export const donationPages = {
  donations: {
    summary:
      "Voluntary contributions to the Trust and current payment availability.",
  },
} satisfies PageDirectory;

export const donationInformation = {
  voluntary:
    "Voluntary contributions can support activities and needs approved by the Trust. Use the email address in the footer to ask which purposes are currently accepting contributions.",
  onlineUnavailable: "Online donations are currently unavailable.",
  paymentUnavailable:
    "Confirm the approved payment method with the Trust before sending money.",
} as const;

type DonationPurpose = {
  id: string;
  name: string;
  purpose: string;
  description: string;
  image?: keyof typeof assets;
};

export const approvedDonationPurposes: readonly DonationPurpose[] = [];
export const approvedDonationMethods: readonly string[] = [];
