import { redirect } from "next/navigation";
import { routes } from "@/config/navigation";

export default function HowToReachPage() {
  redirect(`${routes.visit.href}#travel-options`);
}
