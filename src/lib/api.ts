import type {
  LaunchFilters,
  LaunchQueryResponse,
  LaunchRaw,
  Launchpad,
  Rocket,
} from "@/types";

const getJson = async <T>(path: string): Promise<T> => {
  const res = await fetch(`/api${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  return res.json() as Promise<T>;
};

export const queryLaunches = (filters: LaunchFilters, page: number) => {
  const params = new URLSearchParams({ page: String(page) });
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  return getJson<LaunchQueryResponse>(`/launches?${params}`);
};

export const getLaunch = (id: string) => getJson<LaunchRaw>(`/launches/${id}`);

export const getRocket = (id: string) => getJson<Rocket>(`/rockets/${id}`);

export const getLaunchpad = (id: string) =>
  getJson<Launchpad>(`/launchpads/${id}`);
