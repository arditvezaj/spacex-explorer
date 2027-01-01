import "server-only";

import launchesJson from "@/data/launches.json";
import launchpadsJson from "@/data/launchpads.json";
import rocketsJson from "@/data/rockets.json";
import type {
  Launch,
  LaunchFilters,
  LaunchQueryResponse,
  LaunchRaw,
  Launchpad,
  Rocket,
} from "@/types";

const launches = launchesJson as unknown as LaunchRaw[];
const launchpads = launchpadsJson as Launchpad[];
const rockets = rocketsJson as Rocket[];

const byId = <T extends { id: string }>(items: T[]) =>
  new Map(items.map((item) => [item.id, item]));

const launchById = byId(launches);
const rocketById = byId(rockets);
const launchpadById = byId(launchpads);

export const findLaunch = (id: string) => launchById.get(id);
export const findRocket = (id: string) => rocketById.get(id);
export const findLaunchpad = (id: string) => launchpadById.get(id);

export const findLaunchPopulated = (id: string): Launch | undefined => {
  const launch = findLaunch(id);
  const rocket = launch && findRocket(launch.rocket);
  const launchpad = launch && findLaunchpad(launch.launchpad);
  return launch && rocket && launchpad
    ? { ...launch, rocket, launchpad }
    : undefined;
};

const time = (value: string | undefined) => {
  const parsed = value ? Date.parse(value) : NaN;
  return Number.isNaN(parsed) ? undefined : parsed;
};

export const searchLaunches = (
  filters: LaunchFilters,
  page: number,
  limit: number,
): LaunchQueryResponse => {
  const search = filters.search.trim().toLowerCase();
  const from = time(filters.dateFrom);
  const to = time(filters.dateTo);

  const matches = launches.filter((launch) => {
    const date = launch.date_unix * 1000;
    if (filters.upcoming !== "all" && launch.upcoming !== (filters.upcoming === "upcoming")) return false;
    if (filters.success !== "all" && launch.success !== (filters.success === "success")) return false;
    if (search.length >= 2 && !launch.name.toLowerCase().includes(search)) return false;
    if (from !== undefined && date < from) return false;
    return to === undefined || date <= to;
  });

  const direction = filters.sortDir === "asc" ? 1 : -1;
  matches.sort(
    (a, b) =>
      direction *
      (filters.sortField === "name"
        ? a.name.localeCompare(b.name, "en")
        : a.date_unix - b.date_unix),
  );

  const totalPages = Math.max(1, Math.ceil(matches.length / limit));
  const start = (page - 1) * limit;
  return {
    docs: matches.slice(start, start + limit),
    totalDocs: matches.length,
    limit,
    totalPages,
    page,
    pagingCounter: start + 1,
    hasPrevPage: page > 1,
    hasNextPage: page < totalPages,
    prevPage: page > 1 ? page - 1 : null,
    nextPage: page < totalPages ? page + 1 : null,
  };
};
