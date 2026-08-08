/**
 * Three hero stat counters. `display` is the formatted figure shown (e.g. "09",
 * "100+", "2M+"); `value` drives the optional count-up animation on archive pages.
 */
export type Stat = {
  value: number;
  display: string;
  prefix?: string;
  suffix?: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 9, display: "09", label: "Years building" },
  { value: 27, display: "27", label: "Field types in production" },
  { value: 4, display: "04", label: "Permission layers designed" },
];
