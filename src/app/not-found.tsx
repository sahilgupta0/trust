import {
  PageBanner,
  PageContainer,
  Section,
} from "@/components/layout/page-layout";
import { ButtonLink } from "@/components/ui/links";
import { routes } from "@/config/navigation";

export default function NotFound() {
  return (
    <>
      <PageBanner
        current="Page not found"
        summary="We couldn’t find the page you were looking for."
      />
      <Section>
        <PageContainer>
          <ButtonLink href={routes.home.href}>Return home</ButtonLink>
        </PageContainer>
      </Section>
    </>
  );
}
