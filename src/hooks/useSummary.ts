import { useQuery } from "@tanstack/react-query";
import type { Repo } from "../types";
import { generateSummary } from "../lib/summary";

export function useSummary(repo: Repo) {
  return useQuery({
    queryKey: ["summary", repo.id, repo.updated_at],
    queryFn: () => generateSummary(repo),
    staleTime: Infinity,
  });
}