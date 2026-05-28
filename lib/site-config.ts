const fallbackSiteUrl = "https://tools.mhhorizon.com";

function cleanSiteUrl(value?: string) {
  const raw = value?.trim() || fallbackSiteUrl;
  try {
    return new URL(raw).origin;
  } catch {
    return fallbackSiteUrl;
  }
}

export const siteConfig = {
  name: "MH Tools",
  productLine: "A MH HORIZON Product",
  siteUrl: cleanSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  gaId: process.env.NEXT_PUBLIC_GA_ID?.trim() || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || ""
};

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
