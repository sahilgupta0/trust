"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PageContainer } from "@/components/layout/page-layout";
import { ButtonLink } from "@/components/ui/links";
import { primaryNavigation, routes, type RouteKey } from "@/config/navigation";
import { DesktopDropdown } from "./desktop-dropdown";
import { MobileNavigation } from "./mobile-navigation";
import { NavigationLink } from "./navigation-link";
import styles from "./navigation.module.css";

export function MainNavigation() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<RouteKey | null>(null);
  const desktopNav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!expanded) return;
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !desktopNav.current?.contains(event.target)
      ) {
        setExpanded(null);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [expanded]);

  return (
    <div className={styles.band}>
      <PageContainer>
        <nav className={styles.desktop} aria-label="Primary" ref={desktopNav}>
          <ul className={styles.desktopList}>
            {primaryNavigation.map((group) =>
              group.children ? (
                <DesktopDropdown
                  key={group.route}
                  group={{ ...group, children: group.children }}
                  pathname={pathname}
                  expanded={expanded === group.route}
                  onToggle={() =>
                    setExpanded((current) =>
                      current === group.route ? null : group.route,
                    )
                  }
                  onClose={() =>
                    setExpanded((current) =>
                      current === group.route ? null : current,
                    )
                  }
                />
              ) : (
                <li key={group.route} className={styles.desktopItem}>
                  <NavigationLink
                    route={group.route}
                    pathname={pathname}
                    compactLabel={group.compactLabel}
                  />
                </li>
              ),
            )}
          </ul>
          <ButtonLink
            href={routes.donate.href}
            variant="gold"
            onNavigate={() => setExpanded(null)}
          >
            {routes.donate.label}
          </ButtonLink>
        </nav>
        <MobileNavigation pathname={pathname} />
      </PageContainer>
    </div>
  );
}
