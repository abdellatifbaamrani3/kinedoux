/** The API stores "name — city" in customer_name (max 200 chars) and splits it on the long dash. */
export const NAME_MAX = 120;
export const CITY_MAX = 60;

function clean(value: string, max: number): string {
  return value.replace(/—/g, "-").replace(/\s+/g, " ").trim().slice(0, max).trim();
}

/** Any typed city in Arabic or Latin letters, as long as it has at least two letters. */
export function isCityValid(value: string): boolean {
  return (clean(value, CITY_MAX).match(/\p{L}/gu) || []).length >= 2;
}

export function orderCustomerName(name: string, city: string): string {
  return `${clean(name, NAME_MAX)} — ${clean(city, CITY_MAX)}`;
}
