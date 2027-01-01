import { notFound } from "next/navigation";
import { getLaunchPopulated, queryLaunches } from "@/lib/api";
import { LaunchDetailClient } from "@/components/launches/LaunchDetailClient";

export const revalidate = 3600;

const BUILD_QUERY_TIMEOUT_MS = 10_000;

// Prerendering is an optimisation: if the API is down, skip it instead of
// failing the build. Launch pages are then rendered on their first visit.
export const generateStaticParams = async () => {
  try {
    const res = await queryLaunches(
      {
        query: {},
        options: {
          sort: { date_utc: "desc" },
          select: ["id"],
          page: 1,
          limit: 20,
        },
      },
      AbortSignal.timeout(BUILD_QUERY_TIMEOUT_MS),
    );
    return res.docs.map((l) => ({ id: l.id }));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`Skipping launch prerendering, SpaceX API unavailable: ${reason}`);
    return [];
  }
};

interface Props {
  params: Promise<{ id: string }>;
}

const LaunchDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  let launch;
  try {
    launch = await getLaunchPopulated(id);
  } catch {
    notFound();
  }

  return (
    <LaunchDetailClient
      launch={launch}
      rocket={launch.rocket}
      launchpad={launch.launchpad}
    />
  );
};

export default LaunchDetailPage;
