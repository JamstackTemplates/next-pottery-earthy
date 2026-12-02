// The studio's shared facts. Each value is stored once here and read by every page, the footer,
// metadata and the structured data. Page prose never restates them.
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const headline: string = "Get your hands in clay.";
export const publicEmail = "studio@next-pottery-earthy.jamstacks.net";
export const publicPhone: string = "(505) 555-0148";
export const mapAddress: string = "740 Cerrillos Road, Unit 4, Santa Fe, NM, 87505, US";
export const openingSchedule: string = "Tu-Th 10:00–21:00; Fr 10:00–21:30; Sa 09:00–18:00; Su 12:00–17:00";
export const openingHours = parseOpeningHours(openingSchedule);

export interface Business {
  /** Public display name. It comes from site.config.json `name`; rename the studio there. */
  name: string;
  /** Public contact address shown on every page, never a private notification destination. */
  email: string;
  /** Public phone number as it should be displayed. Blank hides every phone row. */
  phone: string;
  /** Comma-joined postal address. Blank hides the address, map and "Find us" address block. */
  address: string;
  /**
   * Studio hours (front desk and open studio) in the site.config.json `timeZone`.
   * Omit both times for a closed day. Same-day intervals only: no hours past midnight.
   * An empty array hides the hours table and the open-now badge.
   */
  hours: OpeningHours[];
}

export const business: Business = {
  name: site.name,
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  hours: openingHours,
};

/** One-line display address (omitting a trailing ISO country code), or '' when blank. */
export function formattedAddress(address = business.address): string {
  const trimmed = address.trim();
  if (!trimmed) return '';
  return trimmed.replace(/,\s*[A-Z]{2}$/, '');
}
