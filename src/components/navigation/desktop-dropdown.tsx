"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { routes, type NavigationGroup } from "@/config/navigation";
import { NavigationLink } from "./navigation-link";
import styles from "./navigation.module.css";

type DesktopDropdownProps = {
  group: NavigationGroup & {
    children: NonNullable<NavigationGroup["children"]>;
  };
  pathname: string;
  expanded: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export function DesktopDropdown({
  group,
  pathname,
  expanded,
  onToggle,
  onClose,
}: DesktopDropdownProps) {
  const panelId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const sectionHref = routes[group.route].href;
  const active =
    pathname === sectionHref || pathname.startsWith(`${sectionHref}/`);

  function handleKeyDown(event: KeyboardEvent<HTMLLIElement>) {
    if (event.key === "Escape" && expanded) {
      event.preventDefault();
      onClose();
      trigger.current?.focus();
    }
  }

  function handleNavigate() {
    onClose();
    trigger.current?.focus();
  }

  return (
    <li
      className={styles.desktopItem}
      data-active={active || undefined}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onClose();
      }}
    >
      <div className={styles.desktopGroup}>
        {!group.disclosureOnly && (
          <NavigationLink
            route={group.route}
            pathname={pathname}
            compactLabel={group.compactLabel}
            onNavigate={onClose}
          />
        )}
        <button
          type="button"
          className={group.disclosureOnly ? styles.fullToggle : undefined}
          aria-label={`${routes[group.route].label} submenu`}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
          ref={trigger}
        >
          {group.disclosureOnly && (
            <span className={styles.linkLabel}>
              {routes[group.route].label}
            </span>
          )}
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      </div>
      <ul id={panelId} hidden={!expanded} className={styles.desktopPanel}>
        {group.children.map((key) => (
          <li key={key}>
            <NavigationLink
              route={key}
              pathname={pathname}
              onNavigate={handleNavigate}
            />
          </li>
        ))}
      </ul>
    </li>
  );
}
