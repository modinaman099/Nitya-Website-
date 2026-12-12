import { site } from "@/config/site";

const whole = new Intl.NumberFormat(site.locale, { style: "currency", currency: site.currency, maximumFractionDigits: 0 });
const cents = new Intl.NumberFormat(site.locale, { style: "currency", currency: site.currency, minimumFractionDigits: 2 });
export const formatMoney = (n: number) => (Number.isInteger(n) ? whole : cents).format(n);

/** Placeholder facts are written as "[...]" in the data files; see <Fact>. */
export const isPlaceholder = (s: string) => /^\[.*\]$/.test(s.trim());
