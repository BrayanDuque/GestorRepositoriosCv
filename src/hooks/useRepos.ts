import { useQuery } from "@tanstack/react-query";
import { fetchRepos, fetchUser } from "../lib/github";

export function useGithubUser(username: string) {
  return useQuery({
    queryKey: ["user", username],
    queryFn: () => fetchUser(username),
  });
}

export function useRepos(username: string) {
  return useQuery({
    queryKey: ["repos", username],
    queryFn: () => fetchRepos(username),
  });
}