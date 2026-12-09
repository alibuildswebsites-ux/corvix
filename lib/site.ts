const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://corvixlabs.tech";

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, "");
