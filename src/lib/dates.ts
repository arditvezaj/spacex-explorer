/** Launch times are in UTC, so every visitor sees the same date. */
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" });

const shortDate = format({ month: "short", day: "numeric", year: "numeric" });
const longDate = format({ month: "long", day: "numeric", year: "numeric" });
const time = format({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export const formatLaunchDate = (iso: string) => shortDate.format(new Date(iso));

export const formatLaunchTime = (iso: string) => {
  const date = new Date(iso);
  return `${longDate.format(date)} at ${time.format(date)} UTC`;
};
