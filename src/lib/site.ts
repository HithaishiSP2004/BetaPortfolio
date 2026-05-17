/** Canonical site URL (Vercel / Netlify / custom domain). */
export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (typeof raw === "string" && raw.trim().length > 0) {
    return raw.replace(/\/$/, "");
  }
  return "https://hithaishi-sp-portfolio.netlify.app";
}

export const SITE_NAME = "Hithaishi S P";
export const SITE_TITLE =
  "Hithaishi S P | Cybersecurity · AI · Engineering";
export const SITE_DESCRIPTION =
  "MCA Cybersecurity · SOC-minded builder · Apps shipped under NextIn Studios (dream startup name, building in public).";

export const SITE_LINKEDIN =
  "https://www.linkedin.com/in/hithaishi-s-p-192a0a244/";
export const SITE_GITHUB = "https://github.com/HithaishiSP2004";
