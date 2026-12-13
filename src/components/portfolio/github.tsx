import { GITHUB_USERNAME } from "./data";
import { GitHubActivityCard, type ContributionDay, type GitHubSummary } from "./github-card";

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
}

interface GitHubRepoItem {
  stargazers_count?: number;
}

interface ContributionsResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

async function fetchGitHubSummary(): Promise<GitHubSummary> {
  const fallback: GitHubSummary = {
    totalContributions: null,
    contributions: [],
    publicRepos: null,
    stars: null,
    followers: null,
  };
  const token = process.env.GITHUB_TOKEN;
  const apiHeaders: HeadersInit | undefined = token ? { Authorization: `Bearer ${token}` } : undefined;

  try {
    const [userRes, reposRes, contribRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers: apiHeaders,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4500),
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`, {
        headers: apiHeaders,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4500),
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4500),
      }),
    ]);

    let publicRepos: number | null = null;
    let followers: number | null = null;
    let stars: number | null = null;
    let totalContributions: number | null = null;
    let contributions: ContributionDay[] = [];

    if (userRes.status === "fulfilled" && userRes.value.ok) {
      const userData = (await userRes.value.json()) as GitHubUserResponse;
      publicRepos = userData.public_repos ?? null;
      followers = userData.followers ?? null;
    }

    if (reposRes.status === "fulfilled" && reposRes.value.ok) {
      const reposData = (await reposRes.value.json()) as GitHubRepoItem[];
      if (Array.isArray(reposData)) {
        stars = reposData.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0);
      }
    }

    if (contribRes.status === "fulfilled" && contribRes.value.ok) {
      const contribData = (await contribRes.value.json()) as ContributionsResponse;
      if (Array.isArray(contribData.contributions)) {
        contributions = contribData.contributions.map((c) => ({
          date: c.date,
          count: c.count,
          level: Math.min(4, Math.max(0, c.level)) as 0 | 1 | 2 | 3 | 4,
        }));
      }
      totalContributions =
        contribData.total?.lastYear ?? contributions.reduce((sum, c) => sum + c.count, 0);
    }

    return { totalContributions, contributions, publicRepos, stars, followers };
  } catch {
    return fallback;
  }
}

export async function GitHubActivity() {
  const data = await fetchGitHubSummary();
  return <GitHubActivityCard data={data} />;
}
