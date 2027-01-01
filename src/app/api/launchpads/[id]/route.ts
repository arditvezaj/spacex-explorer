import { findLaunchpad } from "@/lib/launchData";

export const GET = async (
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  const item = findLaunchpad((await params).id);
  return item
    ? Response.json(item)
    : Response.json({ message: "Not found" }, { status: 404 });
};
