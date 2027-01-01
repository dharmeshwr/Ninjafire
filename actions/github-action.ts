"use server";

const USER = "dharmeshwr";
const HIDDEN = ["dharmeshwr/amazon-in-clone"];
const HOURLY = { next: { revalidate: 3600 } };

export interface Day {
  date: string;
  week: number;
  weekday: number;
  level: number;
}

export interface Work {
  repo: string;
  pushes: number;
  pulls: number;
  last: string;
}

// The calendar of the profile page: the API only gives it out with a token
export async function getYear(): Promise<{
  total: string;
  days: Day[];
} | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${USER}/contributions`,
      HOURLY,
    );
    const html = await res.text();
    const total = html.match(
      /([\d,]+)\s+contributions?\s+in the last year/,
    )?.[1];
    const days = Array.from(
      html.matchAll(
        /data-date="([\d-]+)" id="contribution-day-component-(\d)-(\d+)" data-level="(\d)"/g,
      ),
    ).map(([, date, weekday, week, level]) => ({
      date,
      week: Number(week),
      weekday: Number(weekday),
      level: Number(level),
    }));

    return total && days.length ? { total, days } : null;
  } catch {
    return null;
  }
}

// Public repositories with pushes or pull requests, the latest first
export async function getRecentWork(): Promise<Work[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USER}/events/public?per_page=100`,
      HOURLY,
    );
    if (!res.ok) return [];

    const repos = new Map<string, Work & { numbers: Set<number> }>();
    for (const { type, repo, payload, created_at } of await res.json()) {
      if (type !== "PushEvent" && type !== "PullRequestEvent") continue;
      if (HIDDEN.includes(repo.name)) continue;
      const work = repos.get(repo.name) ?? {
        repo: repo.name,
        pushes: 0,
        pulls: 0,
        last: created_at,
        numbers: new Set<number>(),
      };
      if (type === "PushEvent") work.pushes++;
      else work.numbers.add(payload.number); // opened and closed are two events
      if (created_at > work.last) work.last = created_at;
      repos.set(repo.name, work);
    }

    return Array.from(repos.values())
      .sort((a, b) => b.last.localeCompare(a.last))
      .slice(0, 5)
      .map(({ numbers, ...work }) => ({ ...work, pulls: numbers.size }));
  } catch {
    return [];
  }
}
