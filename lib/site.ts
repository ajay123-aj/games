import type { Metadata } from "next";

export const siteUrl = "https://iv77.games";

export const siteName = "IV77";

/** Affiliate / download destination used by the buttons and inline links. */
export const downloadUrl =
  "https://share-rxapq9cajg.iv7.info/share/agent/AA6B73HH?data=eyJtIjoyLCJsYW5nIjoiZW4iLCJpZCI6MX0=";

/** Origin of the download link, preconnected in the document head. */
export const downloadOrigin = "https://share-rxapq9cajg.iv7.info";

/**
 * Per-page metadata. Next only shallow-merges `metadata`, so a page that sets
 * `openGraph` would drop the site-wide og:image / og:site_name / og:locale —
 * this helper spells the whole block out for every page.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "en_US",
      type: "website",
      siteName,
      images: [{ url: "/img/logo-512.jpg", width: 512, height: 512 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const navItems = [
  { href: "/about-us/", label: "About – IV77 Game" },
  { href: "/contact-us/", label: "Contact Us – IV77 Game" },
  { href: "/disclaimer/", label: "Disclaimer – IV77" },
  { href: "/privacy-policy/", label: "Privacy Policy – IV77" },
  { href: "/", label: "IV77" },
];
