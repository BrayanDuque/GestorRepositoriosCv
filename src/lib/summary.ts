import type { Repo } from "../types";

async function readmeIntro(repo: Repo): Promise<string | null> {
  try {
    const url = `https://raw.githubusercontent.com/${repo.owner.login}/${repo.name}/HEAD/README.md`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const text = await res.text();

    const paragraph = text
      .split(/\r?\n\r?\n/)
      .map((block) => block.trim())
      .find(
        (block) =>
          block.length > 40 && !/^(#|!\[|\[!\[|<|```|---|\||>)/.test(block)
      );

    if (!paragraph) return null;

    const clean = paragraph
      .replace(/!\[.*?\]\(.*?\)/g, "")
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    return clean.length > 180 ? clean.slice(0, 177) + "…" : clean;
  } catch {
    return null;
  }
}

function fallbackSummary(repo: Repo): string {
  if (repo.description) return repo.description;

  const parts: string[] = [`Proyecto ${repo.name}`];
  if (repo.language) parts.push(`desarrollado en ${repo.language}`);
  if (repo.topics.length) parts.push(`sobre ${repo.topics.slice(0, 3).join(", ")}`);

  const year = new Date(repo.updated_at).getFullYear();
  return `${parts.join(" ")}. Actualizado en ${year}.`;
}

export async function generateSummary(repo: Repo): Promise<string> {
  return (await readmeIntro(repo)) ?? fallbackSummary(repo);
}