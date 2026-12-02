"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { RoundButton } from "@/components/ui/RoundButton";
import { useAvailability } from "@/components/ui/useAvailability";
import { Wordmark } from "@/components/ui/Wordmark";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import type { ContactLinks } from "@/lib/contact";
import { isActivePath } from "@/lib/nav";
import { usePathname } from "next/navigation";
import { ContactButton } from "./ContactButton";
import { calculatorIcons, loanIcons } from "./menuIcons";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  links: ContactLinks;
};

type SectionId = "loans" | "calculators";

type Tile = { href: string; label: string; icon: IconName };

/** Stagger index for the entrance animation (`.menu-in`, globals.css). */
const delay = (index: number) => ({ "--menu-i": index }) as CSSProperties;

/** Two-digit row number in the mono label style ("01", "02"…). */
const rowNumber = (index: number) => String(index + 1).padStart(2, "0");

function RowLabel({ index, title, current }: { index: number; title: string; current: boolean }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="flex w-8 shrink-0 items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-gold-deep"
      >
        {rowNumber(index)}
        {current && <span className="size-1.5 rounded-full bg-gold" />}
      </span>
      <span
        className={cn(
          "flex-1 font-head text-[23px] leading-none font-extrabold tracking-[-0.035em]",
          current && "text-petrol",
        )}
      >
        {title}
      </span>
    </>
  );
}

const rowClass = "flex min-h-[60px] w-full items-center gap-3 text-left no-underline";
const endClass =
  "grid size-8 shrink-0 place-items-center rounded-full text-sea transition-[transform,background-color,color] duration-[250ms] ease-out-soft";

/** Opened section: a frosted card holding a 2-column grid of tiles; the last tile links to all. */
function TileGrid({ tiles, all }: { tiles: Tile[]; all: Tile }) {
  const base =
    "menu-tile-in h-full gap-2.5 rounded-2xl p-3 text-sm leading-tight font-medium no-underline transition-colors duration-150";
  const tile = cn(base, "grid min-h-[92px] content-start");
  // With an even tile count the "all" tile would sit alone, so it spans the row as a slim bar.
  const wide = tiles.length % 2 === 0;
  return (
    <div className="glass mb-3.5 rounded-[22px] p-2 shadow-[0_10px_30px_-20px_rgb(14_22_21/0.35)]">
      <ul className="grid grid-cols-2 gap-1.5">
        {tiles.map((item, i) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={cn(tile, "bg-paper hover:bg-sand")}
              style={delay(Math.floor(i / 2))}
            >
              <span className="grid size-9 place-items-center rounded-xl bg-sea/10 text-sea">
                <Icon name={item.icon} className="size-5" />
              </span>
              {item.label}
            </Link>
          </li>
        ))}
        <li className={cn(wide && "col-span-2")}>
          <Link
            href={all.href}
            className={cn(
              wide
                ? cn(base, "flex items-center justify-between pl-4")
                : cn(tile, "content-between"),
              "bg-petrol text-white hover:bg-ink",
            )}
            style={delay(Math.floor(tiles.length / 2))}
          >
            {wide && all.label}
            <span className="grid size-9 place-items-center rounded-xl bg-white/12 text-gold">
              <Icon name={all.icon} className="size-5" />
            </span>
            {!wide && all.label}
          </Link>
        </li>
      </ul>
    </div>
  );
}

function Accordion({
  id,
  index,
  title,
  current,
  openId,
  onToggle,
  children,
}: {
  id: SectionId;
  index: number;
  title: string;
  current: boolean;
  openId: SectionId | null;
  onToggle: (id: SectionId) => void;
  children: ReactNode;
}) {
  const open = openId === id;
  return (
    <li className={cn("menu-in", !open && "border-b border-line")} style={delay(index)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`mobile-${id}`}
        onClick={() => onToggle(id)}
        className={cn(rowClass, "cursor-pointer")}
      >
        <RowLabel index={index} title={title} current={current} />
        <span className={cn(endClass, open && "rotate-180 bg-petrol text-white")}>
          <Icon name="chevron" />
        </span>
      </button>
      <div
        id={`mobile-${id}`}
        inert={!open}
        data-open={open}
        className={cn(
          "grid transition-[grid-template-rows] duration-[250ms] ease-out-soft",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </li>
  );
}

/**
 * Phone/tablet navigation (NAV-6): a slide-in panel built on a native modal <dialog>, which
 * gives focus trapping, Esc to close and an inert page behind it without extra code.
 */
export function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState<SectionId | null>(null);
  const available = useAvailability()?.open === true;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  // The panel only exists below the desktop breakpoint; close it if the window grows past it.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1280px)");
    const onChange = () => query.matches && onClose();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [onClose]);

  const toggle = (id: SectionId) => setSection((current) => (current === id ? null : id));

  const loanTiles: Tile[] = site.loans.map((loan) => ({
    href: `/krediti/${loan.slug}`,
    label: loan.name,
    icon: loanIcons[loan.slug],
  }));
  const calculatorTiles: Tile[] = site.calculators
    .filter((calc) => calc.available)
    .map((calc) => ({
      href: `/kalkulatori/${calc.slug}`,
      label: calc.name,
      icon: calculatorIcons[calc.slug],
    }));
  const pageLinks = site.nav.filter((item) => item.kind === "link");

  return (
    <dialog
      ref={dialogRef}
      id="mobile-menu"
      aria-label="Меню"
      onCancel={(event) => {
        // Esc: let state drive the close so the burger's aria-expanded never goes stale.
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        // A press on the backdrop (the dialog element itself) dismisses the panel.
        if (event.target === event.currentTarget) onClose();
      }}
      className="drawer fixed inset-y-0 right-0 m-0 h-dvh max-h-none w-[min(420px,100vw)] max-w-none bg-paper p-0 text-ink shadow-bar"
    >
      <div
        className="flex h-full flex-col"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) onClose();
        }}
      >
        <div className="drawer-head shrink-0 px-5 pt-4 pb-5 text-white">
          <div className="flex items-center justify-between">
            <Wordmark href="/" tone="light" />
            <RoundButton label="Затвори менюто" onClick={onClose} size="xs" tone="glass">
              <Icon name="close" className="size-[22px]" />
            </RoundButton>
          </div>
          <p className="mt-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-mist uppercase">
            {/* Green in working hours, grey out of hours and on holidays (as AvailabilityStatus). */}
            <span aria-hidden="true" className="relative flex size-1.5">
              {available && (
                <span className="absolute inset-0 rounded-full bg-online opacity-60 motion-safe:animate-ping" />
              )}
              <span
                className={cn(
                  "relative size-1.5 rounded-full",
                  available ? "bg-online" : "bg-haze",
                )}
              />
            </span>
            {site.person.role}
          </p>
        </div>

        <ul className="flex-1 overflow-y-auto overscroll-contain px-5 pt-1.5 pb-4">
          <Accordion
            id="loans"
            index={0}
            title="Кредити"
            current={isActivePath(pathname, "/krediti")}
            openId={section}
            onToggle={toggle}
          >
            <TileGrid
              tiles={loanTiles}
              all={{ href: "/krediti", label: "Всички кредити", icon: "arrow" }}
            />
          </Accordion>
          <Accordion
            id="calculators"
            index={1}
            title="Калкулатори"
            current={isActivePath(pathname, "/kalkulatori")}
            openId={section}
            onToggle={toggle}
          >
            <TileGrid
              tiles={calculatorTiles}
              all={{ href: "/kalkulatori", label: "Всички калкулатори", icon: "arrow" }}
            />
          </Accordion>
          {pageLinks.map((item, i) => {
            const current = isActivePath(pathname, item.href);
            return (
              <li
                key={item.label}
                className="menu-in border-b border-line last:border-b-0"
                style={delay(i + 2)}
              >
                <Link
                  href={item.href}
                  className={rowClass}
                  aria-current={current ? "page" : undefined}
                >
                  <RowLabel index={i + 2} title={item.label} current={current} />
                  <span className={endClass}>
                    <Icon name="arrow" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="grid shrink-0 gap-2.5 border-t border-line bg-sand px-4 pt-3.5 pb-[max(1.125rem,env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-3 gap-2">
            {/* No icon: at 360 px the three pills are ~104 px wide and the label needs it all. */}
            <ContactButton href={links.tel} size="bar">
              Обаждане
            </ContactButton>
            <ContactButton href={links.viber} size="bar" variant="viber">
              Viber
            </ContactButton>
            <ContactButton href={links.whatsapp} size="bar" variant="whatsapp">
              WhatsApp
            </ContactButton>
          </div>
          <Link href={site.consultation.href} className={buttonClasses("dark", "btn-shine")}>
            {site.consultation.label}
            <span
              aria-hidden="true"
              className="grid size-[30px] place-items-center rounded-full bg-gold text-ink"
            >
              <Icon name="arrow" className="size-[18px]" />
            </span>
          </Link>
        </div>
      </div>
    </dialog>
  );
}
