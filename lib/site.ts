const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://corvix-pi.vercel.app";

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, "");
