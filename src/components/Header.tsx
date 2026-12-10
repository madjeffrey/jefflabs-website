"use client";

import { usePathname } from "next/navigation";
import React, { Fragment } from "react";
import { IconButton, ToggleButton } from "@/components/ui/Button";
import { routes, social, about, blog, work, gallery } from "@/resources";
import type { IconName } from "@/resources/icons";

const navItems: { href: keyof typeof routes; icon: IconName; label: string }[] = [
  { href: "/about", icon: "person", label: about.label },
  { href: "/work", icon: "grid", label: work.label },
  { href: "/blog", icon: "book", label: blog.label },
  { href: "/gallery", icon: "gallery", label: gallery.label },
];

const headerSocials = social.filter(
  (item) => item.essential && item.display !== false && item.link,
);

export const Header: React.FC = () => {
  const pathname = usePathname() ?? "";

  const socialWidgets = (
    <div
      aria-label="Social links"
      className="flex items-center gap-0.5 rounded-full bg-[var(--nav-bg)] p-1 shadow-[0_8px_28px_-6px_rgba(0,0,0,0.4)] backdrop-blur-xl"
    >
      {headerSocials.map((item) => (
        <IconButton
          key={item.name}
          href={item.link}
          icon={item.icon}
          tooltip={item.name}
          tooltipPosition="bottom"
          size="s"
          variant="ghost"
        />
      ))}
    </div>
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-20 hidden h-20 bg-gradient-to-b from-page to-transparent md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20 block h-20 bg-gradient-to-t from-page to-transparent md:hidden"
      />

      {headerSocials.length > 0 && (
        <div className="relative z-20 flex w-full items-center justify-end px-4 pt-4 md:hidden">
          {socialWidgets}
        </div>
      )}

      <header className="fixed bottom-5 inset-x-0 z-30 flex w-full items-center justify-between px-4 md:sticky md:top-4 md:bottom-auto md:px-8">
        <div className="hidden md:flex flex-1" aria-hidden="true" />

        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex items-center gap-0.5 rounded-full bg-[var(--nav-bg)] p-1 shadow-[0_8px_28px_-6px_rgba(0,0,0,0.4)] backdrop-blur-xl"
        >
          {routes["/"] && (
            <ToggleButton
              prefixIcon="home"
              href="/"
              aria-label="Home"
              selected={pathname === "/"}
            />
          )}
          <div className="mx-0.5 h-4 w-px bg-border-strong" />
          {navItems.map(
            (item) =>
              routes[item.href] && (
                <Fragment key={item.href}>
                  <div className="hidden sm:block">
                    <ToggleButton
                      prefixIcon={item.icon}
                      href={item.href}
                      label={item.label}
                      selected={pathname.startsWith(item.href)}
                    />
                  </div>
                  <div className="block sm:hidden">
                    <ToggleButton
                      prefixIcon={item.icon}
                      href={item.href}
                      aria-label={item.label}
                      selected={pathname.startsWith(item.href)}
                    />
                  </div>
                </Fragment>
              ),
          )}
        </nav>

        <div className="hidden md:flex flex-1 items-center justify-end">
          {headerSocials.length > 0 && socialWidgets}
        </div>
      </header>
    </>
  );
};
