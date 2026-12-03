import { useQuery } from "@tanstack/react-query";
import { generateSummary } from "../lib/summary";
import type { Repo } from "../types";
import type { CvProject } from "../types/cv";

export function useCvProjects(repos: Repo[] | undefined) {
  return useQuery({
    queryKey: ["cv-projects", repos?.map((r) => `${r.id}-${r.updated_at}`)],
    enabled: !!repos,
    staleTime: Infinity,
    queryFn: async (): Promise<CvProject[]> =>
      Promise.all(
        repos!.slice(0, 4).map(async (r) => ({
          name: r.name,
          url: r.html_url,
          language: r.language,
          summary: await generateSummary(r),
        }))
      ),
  });
}