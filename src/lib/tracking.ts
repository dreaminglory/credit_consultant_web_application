import type { Consent } from "./consent";

/**
 * Pure parts of the consent-gated ad tracking (FR-28). Nothing here touches the DOM; the
 * loader is `components/consent/tracker.ts`.
 */

export type TrackingIds = {
  metaPixelId?: string;
  googleAdsId?: string;
  googleAdsConversionLabel?: string;
  /** Conversion action for phone, Viber and WhatsApp clicks; optional. */
  googleAdsContactLabel?: string;
};

type ConsentValue = "granted" | "denied";

/** Google Consent Mode v2 state for a consent choice; everything denied by default. */
export function consentModeState(consent: Pick<Consent, "marketing"> | null) {
  const value: ConsentValue = consent?.marketing ? "granted" : "denied";
  return {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  } as const;
}

/** Google Ads `send_to` for the request conversion, or null until both IDs are configured. */
export function conversionTarget(ids: TrackingIds): string | null {
  if (!ids.googleAdsId || !ids.googleAdsConversionLabel) return null;
  return `${ids.googleAdsId}/${ids.googleAdsConversionLabel}`;
}

/** True when there is anything to load at all. */
export function hasMarketingIds(ids: TrackingIds): boolean {
  return Boolean(ids.metaPixelId || ids.googleAdsId);
}

/** First-party cookies set by Meta Pixel and Google Ads; cleared when consent is withdrawn. */
export const marketingCookiePrefixes = ["_fbp", "_fbc", "_gcl_", "_ga", "_gid"] as const;

export function isMarketingCookie(name: string): boolean {
  return marketingCookiePrefixes.some((prefix) => name.startsWith(prefix));
}

/**
 * Page URL for client-side page views: origin + path only. Query strings may hold campaign or
 * other parameters and never go into analytics events (CLAUDE.md privacy rules).
 */
export function pageLocation(origin: string, pathname: string): string {
  return `${origin}${pathname}`;
}

/** Contact channels whose link clicks count as a "Contact" conversion (FR-28). */
export type ContactChannel = "phone" | "viber" | "whatsapp";

/**
 * Channel of a contact link from its href, or null for any other link. Matches the hrefs built
 * by `lib/contact.ts` (tel:, viber://chat, https://wa.me) plus WhatsApp's long form.
 */
export function contactChannel(href: string): ContactChannel | null {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "phone";
  if (value.startsWith("viber:")) return "viber";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|(web\.)?whatsapp\.com\/send)(\/|\?|$)/.test(value)) {
    return "whatsapp";
  }
  return null;
}

/** Google Ads `send_to` for the contact-click conversion, or null until it is configured. */
export function contactConversionTarget(ids: TrackingIds): string | null {
  if (!ids.googleAdsId || !ids.googleAdsContactLabel) return null;
  return `${ids.googleAdsId}/${ids.googleAdsContactLabel}`;
}

/**
 * Domain for first-party ad cookies: the registrable domain with a leading dot (as Meta and
 * Google set them), or null on localhost and IP addresses, where a Domain attribute is refused.
 */
export function adCookieDomain(hostname: string): string | null {
  if (!hostname.includes(".") || /^[\d.]+$/.test(hostname) || hostname.includes(":")) return null;
  return `.${hostname.split(".").slice(-2).join(".")}`;
}

/** Click IDs are URL-safe tokens; anything else is not written into a cookie. */
const CLICK_ID = /^[A-Za-z0-9_-]{10,300}$/;
const CLICK_COOKIE_MAX_AGE_S = 60 * 60 * 24 * 90;

type ClickIds = { gclid?: string; fbclid?: string };
type ClickContext = {
  /** Query string of the current page: an ID in it is read by the platform itself. */
  search: string;
  /** `document.cookie`: an existing click cookie is never replaced. */
  cookies: string;
  hostname: string;
  secure: boolean;
  now: Date;
};

function hasCookie(cookies: string, prefix: string) {
  return cookies.split(";").some((part) => part.trim().startsWith(prefix));
}

/**
 * Cookies that hand a stored ad click ID to Meta Pixel (`_fbc`) and Google Ads (`_gcl_aw`) when
 * the visitor accepted marketing cookies on a later page than the one the ad opened (FR-5,
 * FR-28). The platforms read the ID only from the address bar, which no longer has it by then.
 * Formats: Meta `fb.1.<ms>.<fbclid>` (documented), Google `GCL.<s>.<gclid>`. Called only after
 * consent and before the scripts load; the IDs identify an ad click, not a person.
 */
export function clickIdCookies(stored: ClickIds, context: ClickContext): string[] {
  const params = new URLSearchParams(context.search);
  const domain = adCookieDomain(context.hostname);
  const attrs = [
    "Path=/",
    `Max-Age=${CLICK_COOKIE_MAX_AGE_S}`,
    "SameSite=Lax",
    ...(domain ? [`Domain=${domain}`] : []),
    ...(context.secure ? ["Secure"] : []),
  ].join("; ");
  const ms = context.now.getTime();
  const cookies: string[] = [];

  const { fbclid, gclid } = stored;
  if (
    fbclid &&
    CLICK_ID.test(fbclid) &&
    !params.has("fbclid") &&
    !hasCookie(context.cookies, "_fbc=")
  ) {
    cookies.push(`_fbc=fb.1.${ms}.${fbclid}; ${attrs}`);
  }
  if (
    gclid &&
    CLICK_ID.test(gclid) &&
    !params.has("gclid") &&
    !hasCookie(context.cookies, "_gcl_aw=")
  ) {
    cookies.push(`_gcl_aw=GCL.${Math.floor(ms / 1000)}.${gclid}; ${attrs}`);
  }
  return cookies;
}
