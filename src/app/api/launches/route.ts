import type { NextRequest } from "next/server";
import { searchLaunches } from "@/lib/launchData";
import type { LaunchFilters } from "@/types";

const PAGE_SIZE = 20;

const oneOf = <T extends string>(value: string | null, allowed: readonly T[]): T =>
  allowed.find((item) => item === value) ?? allowed[0];

/** The first value of each list is the default. */
export const GET = (request: NextRequest) => {
  const params = request.nextUrl.searchParams;
  const filters: LaunchFilters = {
    upcoming: oneOf(params.get("upcoming"), ["all", "upcoming", "past"]),
    success: oneOf(params.get("success"), ["all", "success", "failure"]),
    search: params.get("search") ?? "",
    sortField: oneOf(params.get("sortField"), ["date_utc", "name"]),
    sortDir: oneOf(params.get("sortDir"), ["desc", "asc"]),
    dateFrom: params.get("dateFrom") ?? undefined,
    dateTo: params.get("dateTo") ?? undefined,
  };
  const page = Math.max(1, Math.trunc(Number(params.get("page"))) || 1);

  return Response.json(searchLaunches(filters, page, PAGE_SIZE));
};
