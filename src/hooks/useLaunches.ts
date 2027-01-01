"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { queryLaunches } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { LaunchFilters } from "@/types";

export const useLaunches = (filters: LaunchFilters) => {
  return useInfiniteQuery({
    queryKey: queryKeys.launches.list(filters),
    queryFn: ({ pageParam }) => queryLaunches(filters, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
    staleTime: 60 * 1000,
  });
};
