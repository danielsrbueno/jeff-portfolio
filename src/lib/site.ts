import siteDataRaw from "@/data/site.json";
import type { SiteData } from "@/types/portfolio";

const siteData: SiteData = siteDataRaw;

export function getSiteData(): SiteData {
  return siteData;
}
