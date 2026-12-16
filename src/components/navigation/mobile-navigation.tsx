"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  primaryNavigation,
  routes,
  type NavigationGroup,
  type RouteKey,
} from "@/config/navigation";
import { NavigationLink } from "./navigation-link";
import styles from "./navigation.module.css";

type MobileGroupProps = {
  group: NavigationGroup;
  pathname: string;
  expanded: boolean;
  onToggle: () => void;
  onCollapse: () => void;
  onNavigate: () => void;
};

function MobileGroup({
  group,
  pathname,
  expanded,
  onToggle,
  onCollapse,
  onNavigate,
}: MobileGroupProps) {
  const panelId = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLLIElement>) {
    if (event.key === "Escape" && expanded) {
      event.preventDefault();
      event.stopPropagation();
      onCollapse();
      toggle.current?.focus();
    }
  }

  return (
    <li onKeyDown={handleKeyDown}>
      <div className={styles.mobileDestination}>
        {!group.disclosureOnly && (
          <NavigationLink
            route={group.route}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        )}
        {group.children && (
          <button
            type="button"
            className={group.disclosureOnly ? styles.fullToggle : undefined}
            ref={toggle}
            onClick={onToggle}
            aria-label={`${routes[group.route].label} submenu`}
            aria-expanded={expanded}
            aria-controls={panelId}
          >
            {group.disclosureOnly && (
              <span className={styles.linkLabel}>
                {routes[group.route].label}
              </span>
            )}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
        )}
      </div>
      {group.children && (
        <ul className={styles.mobileChildren} hidden={!expanded} id={panelId}>
          {group.children.map((key) => (
            <li key={key}>
              <NavigationLink
                route={key}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

type MobileNavigationProps = { pathname: string };

export function MobileNavigation({ pathname }: MobileNavigationProps) {
  const panelId = useId();
  const region = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<RouteKey | null>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !region.current?.contains(event.target)
      ) {
        setOpen(false);
        setExpandedGroup(null);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function close(restoreFocus = false) {
    setOpen(false);
    setExpandedGroup(null);
    if (restoreFocus) trigger.current?.focus();
  }

  return (
    <nav
      className={styles.mobile}
      aria-label="Primary"
      ref={region}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          close(true);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className={styles.mobileBar}>
        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => (open ? close() : setOpen(true))}
          ref={trigger}
        >
          {open ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
          Menu
        </button>
      </div>
      <ul id={panelId} hidden={!open} className={styles.mobilePanel}>
        {primaryNavigation.map((group) => (
          <MobileGroup
            key={group.route}
            group={group}
            expanded={expandedGroup === group.route}
            pathname={pathname}
            onToggle={() =>
              setExpandedGroup((current) =>
                current === group.route ? null : group.route,
              )
            }
            onCollapse={() => setExpandedGroup(null)}
            onNavigate={() => close(true)}
          />
        ))}
      </ul>
    </nav>
  );
}
