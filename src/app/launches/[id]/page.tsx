import { notFound } from "next/navigation";
import { findLaunchPopulated, searchLaunches } from "@/lib/launchData";
import { LaunchDetailClient } from "@/components/launches/LaunchDetailClient";

/** The newest launches are built ahead, the others on their first visit. */
export const generateStaticParams = () =>
  searchLaunches(
    { upcoming: "all", success: "all", search: "", sortField: "date_utc", sortDir: "desc" },
    1,
    20,
  ).docs.map(({ id }) => ({ id }));

interface Props {
  params: Promise<{ id: string }>;
}

const LaunchDetailPage = async ({ params }: Props) => {
  const launch = findLaunchPopulated((await params).id);
  if (!launch) notFound();

  return (
    <LaunchDetailClient
      launch={launch}
      rocket={launch.rocket}
      launchpad={launch.launchpad}
    />
  );
};

export default LaunchDetailPage;
