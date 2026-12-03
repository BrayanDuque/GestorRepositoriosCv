import type { GithubUser, Repo } from "../types";

const BASE = "https://api.github.com";

export async function fetchUser(username: string): Promise<GithubUser> {
  const res = await fetch(`${BASE}/users/${username}`);
  if (!res.ok) throw new Error("Usuario no encontrado");
  return res.json();
}

export async function fetchRepos(username: string): Promise<Repo[]> {
  const res = await fetch(
    `${BASE}/users/${username}/repos?per_page=100&sort=updated`
  );
  if (!res.ok) throw new Error("No se pudieron cargar los repositorios");
  const repos: Repo[] = await res.json();

  return repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);
}