import { describe, expect, it } from "vitest";
import { contactLinks } from "./contact";
import {
  adCookieDomain,
  clickIdCookies,
  contactChannel,
  contactConversionTarget,
} from "./tracking";

describe("contactChannel", () => {
  it("recognises the links the site builds", () => {
    const links = contactLinks({ phoneE164: "+359898354495", email: "x@example.com" });
    expect(contactChannel(links.tel!)).toBe("phone");
    expect(contactChannel(links.viber!)).toBe("viber");
    expect(contactChannel(links.whatsapp!)).toBe("whatsapp");
  });

  it("recognises WhatsApp's long form", () => {
    expect(contactChannel("https://api.whatsapp.com/send?phone=359898354495")).toBe("whatsapp");
  });

  it("ignores other links", () => {
    expect(contactChannel("/konsultacia")).toBeNull();
    expect(contactChannel("mailto:someone@example.com")).toBeNull();
    expect(contactChannel("https://wa.me.example.com/")).toBeNull();
    expect(contactChannel("https://example.com/?u=tel:1")).toBeNull();
  });
});

describe("contactConversionTarget", () => {
  it("needs both the Ads ID and the contact label", () => {
    expect(contactConversionTarget({ googleAdsId: "AW-1" })).toBeNull();
    expect(contactConversionTarget({ googleAdsId: "AW-1", googleAdsContactLabel: "abc" })).toBe(
      "AW-1/abc",
    );
  });
});

describe("adCookieDomain", () => {
  it("uses the registrable domain", () => {
    expect(adCookieDomain("extraconsultbg.com")).toBe(".extraconsultbg.com");
    expect(adCookieDomain("www.extraconsultbg.com")).toBe(".extraconsultbg.com");
  });

  it("sets no domain on localhost or an IP", () => {
    expect(adCookieDomain("localhost")).toBeNull();
    expect(adCookieDomain("127.0.0.1")).toBeNull();
  });
});

describe("clickIdCookies", () => {
  const gclid = "Cj0KCQiA_test-gclid_123";
  const fbclid = "IwAR0_test-fbclid_456";
  const base = {
    search: "",
    cookies: "",
    hostname: "extraconsultbg.com",
    secure: true,
    now: new Date("2026-12-05T10:00:00.000Z"),
  };

  it("writes Meta and Google click cookies in their formats", () => {
    const [fbc, gcl] = clickIdCookies({ gclid, fbclid }, base);
    expect(fbc).toMatch(/^_fbc=fb\.1\.1796464800000\.IwAR0_test-fbclid_456; /);
    expect(gcl).toMatch(/^_gcl_aw=GCL\.1796464800\.Cj0KCQiA_test-gclid_123; /);
    expect(fbc).toContain("Domain=.extraconsultbg.com");
    expect(fbc).toContain("Max-Age=7776000");
    expect(fbc).toContain("Secure");
  });

  it("leaves it to the platform when the ID is still in the address", () => {
    expect(
      clickIdCookies({ gclid, fbclid }, { ...base, search: `?gclid=${gclid}&fbclid=${fbclid}` }),
    ).toEqual([]);
  });

  it("never replaces an existing click cookie", () => {
    const cookies = "_fbc=fb.1.1.old; _gcl_aw=GCL.1.old";
    expect(clickIdCookies({ gclid, fbclid }, { ...base, cookies })).toEqual([]);
  });

  it("refuses IDs that are not URL-safe tokens", () => {
    expect(clickIdCookies({ gclid: "abc; Domain=evil.com", fbclid: "short" }, base)).toEqual([]);
  });

  it("writes nothing without stored IDs", () => {
    expect(clickIdCookies({}, base)).toEqual([]);
  });
});
