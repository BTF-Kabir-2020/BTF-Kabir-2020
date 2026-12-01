#!/usr/bin/env node
/**
 * build-cards.mjs — regenerates assets/github-stats.svg + assets/top-languages.svg
 *
 * Why this exists: the profile README used github-readme-stats.vercel.app, a free
 * shared Vercel deployment that rate-limits and 502s under load, so the cards were
 * blank half the time. These cards are committed to the repo and rendered from the
 * repo itself — no third-party host in the path, no rate limit, no downtime.
 *
 * Run:  GITHUB_TOKEN=$(gh auth token) node scripts/build-cards.mjs
 *       (or just `npm run cards` — it falls back to `gh auth token`)
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const USER = "BTF-Kabir-2020";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "assets");

// ---------------------------------------------------------------- theme
const T = {
  bg0: "#0E141B",
  bg1: "#090D12",
  edge: "#1D2634",
  rule: "#161D28",
  ink: "#E6EDF3",
  dim: "#8B98A9",
  faint: "#5D6B7C",
  accent: "#CE422B", // oxide — the Rust mark's own red
  font: "-apple-system,BlinkMacSystemFont,'Segoe UI',Ubuntu,Helvetica,Arial,sans-serif",
  mono: "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace",
};

const LANG_COLOR = {
  Rust: "#DEA584",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Shell: "#89E051",
  CSS: "#8B5CF6",
  SCSS: "#C6538C",
  Vue: "#41B883",
  HTML: "#E34C26",
  C: "#555555",
  "C++": "#F34B7D",
  "C#": "#178600",
  Python: "#3572A5",
  Go: "#00ADD8",
  Dockerfile: "#384D54",
  Nix: "#7E7EFF",
  Slint: "#2379F4",
  PowerShell: "#012456",
  Makefile: "#427819",
  Lua: "#000080",
  Java: "#B07219",
  Handlebars: "#F7931E",
  Astro: "#FF5A03",
  Svelte: "#FF3E00",
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const nf = (n) => Number(n).toLocaleString("en-US");

const memberSince = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

// ---------------------------------------------------------------- data
function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8" }).trim();
  } catch {
    throw new Error("no token: set GITHUB_TOKEN or run `gh auth login`");
  }
}

const TK = token();

async function api(p) {
  const res = await fetch(`https://api.github.com${p}`, {
    headers: {
      Authorization: `Bearer ${TK}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "readme-card-builder",
    },
  });
  if (!res.ok) throw new Error(`${p} -> ${res.status} ${res.statusText}`);
  return res.json();
}

async function collect() {
  const user = await api(`/users/${USER}`);

  // Owned repos + every org repo this account can see. Org repos matter: pomra
  // lives under /Ghourchiani, so a user-only walk drops Go out of the chart
  // entirely and the card quietly lies about the stack.
  const targets = [];

  const own = [];
  for (let page = 1; ; page++) {
    const batch = await api(`/users/${USER}/repos?per_page=100&type=owner&page=${page}`);
    own.push(...batch);
    if (batch.length < 100) break;
  }
  for (const r of own.filter((r) => !r.fork && !r.archived)) {
    targets.push({ owner: USER, name: r.name, stars: r.stargazers_count });
  }

  const orgs = await api(`/user/orgs`).catch(() => []);
  for (const org of orgs) {
    const batch = await api(`/orgs/${org.login}/repos?per_page=100&type=public`).catch(() => []);
    for (const r of batch.filter((r) => !r.fork && !r.archived)) {
      targets.push({ owner: org.login, name: r.name, stars: r.stargazers_count });
    }
  }

  const stars = targets.reduce((a, r) => a + r.stars, 0);

  const totals = {};
  let repoCount = 0;
  await Promise.all(
    targets.map(async (r) => {
      try {
        const langs = await api(`/repos/${r.owner}/${r.name}/languages`);
        if (!Object.keys(langs).length) return; // empty repo — no code, not counted
        repoCount++;
        for (const [k, v] of Object.entries(langs)) totals[k] = (totals[k] || 0) + v;
      } catch {
        /* 404 / empty — skip */
      }
    }),
  );

  // Contributions: GraphQL is the only endpoint that reports them.
  const gql = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${TK}`, "Content-Type": "application/json", "User-Agent": "readme-card-builder" },
    body: JSON.stringify({
      query: `query { user(login: "${USER}") { contributionsCollection {
        totalCommitContributions totalPullRequestContributions
        totalPullRequestReviewContributions totalIssueContributions } } }`,
    }),
  }).then((r) => r.json());

  const c = gql?.data?.user?.contributionsCollection ?? {};
  const bytes = Object.values(totals).reduce((a, b) => a + b, 0);
  const langs = Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .map(([name, b]) => ({ name, pct: (b / bytes) * 100 }));

  return {
    user,
    stats: {
      commits: c.totalCommitContributions ?? 0,
      prs: c.totalPullRequestContributions ?? 0,
      reviews: c.totalPullRequestReviewContributions ?? 0,
      issues: c.totalIssueContributions ?? 0,
      repos: repoCount,
      stars,
      followers: user.followers,
    },
    langs,
    bytes,
    repoCount,
  };
}

// ---------------------------------------------------------------- card: stats
function statsCard({ stats, user }) {
  const W = 424;
  const H = 212;
  const PAD = 22;
  const cellW = (W - PAD * 2) / 3;

  const metrics = [
    ["Commits", nf(stats.commits)],
    ["Pull requests", nf(stats.prs)],
    ["Reviews", nf(stats.reviews)],
    ["Repositories", nf(stats.repos)],
    ["Stars", nf(stats.stars)],
    ["Followers", nf(stats.followers)],
  ];

  const cell = (i, x, y) => {
    const [label, value] = metrics[i];
    return `
    <g transform="translate(${x},${y})">
      <text x="0" y="0" font-family="${T.font}" font-size="25" font-weight="600"
            fill="${T.ink}" letter-spacing="-0.4">${esc(value)}</text>
      <text x="0" y="17" font-family="${T.font}" font-size="9.5" font-weight="500"
            fill="${T.faint}" letter-spacing="1.1">${esc(label.toUpperCase())}</text>
    </g>`;
  };

  const rows = [0, 1].map((r) =>
    metrics
      .slice(r * 3, r * 3 + 3)
      .map((_, i) => cell(r * 3 + i, PAD + i * cellW, 92 + r * 60))
      .join(""),
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"
     role="img" aria-labelledby="t1 d1">
  <title id="t1">GitHub stats for ${esc(USER)}</title>
  <desc id="d1">Commits, pull requests, reviews, repositories, stars and followers.</desc>
  <defs>
    <linearGradient id="sbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${T.bg0}"/><stop offset="1" stop-color="${T.bg1}"/>
    </linearGradient>
    <linearGradient id="sline" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${T.accent}" stop-opacity=".9"/>
      <stop offset=".55" stop-color="${T.accent}" stop-opacity=".15"/>
      <stop offset="1" stop-color="${T.accent}" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="url(#sbg)" stroke="${T.edge}"/>
  <rect x="14" y="0" width="${W - 28}" height="2" rx="1" fill="url(#sline)"/>

  <text x="${PAD}" y="38" font-family="${T.font}" font-size="10" font-weight="600"
        fill="${T.dim}" letter-spacing="1.8">GITHUB / LAST 12 MONTHS</text>
  <text x="${W - PAD}" y="38" text-anchor="end" font-family="${T.mono}" font-size="9.5"
        fill="${T.faint}">@${esc(user.login)}</text>

  <line x1="${PAD}" y1="54" x2="${W - PAD}" y2="54" stroke="${T.rule}"/>
  <line x1="${PAD}" y1="126" x2="${W - PAD}" y2="126" stroke="${T.rule}"/>

  ${rows[0]}
  ${rows[1]}

  <text x="${PAD}" y="${H - 14}" font-family="${T.font}" font-size="9" fill="${T.faint}"
        letter-spacing=".3">member since ${esc(memberSince(user.created_at))} · ${nf(stats.issues)} issues opened</text>
</svg>
`;
}

// ---------------------------------------------------------------- card: languages
function langsCard({ langs, repoCount, bytes }) {
  const W = 424;
  const H = 212;
  const PAD = 22;
  const trackW = W - PAD * 2;
  const TOP = 6;

  // Pinned: these four always hold a row, whatever the byte math says. The rest
  // of the chart is filled by size. A pinned language with zero bytes is skipped
  // rather than faked.
  const PINNED = ["Rust", "TypeScript", "Go", "C++"];
  const byName = new Map(langs.map((l) => [l.name, l]));
  const pinned = PINNED.map((n) => byName.get(n))
    .filter(Boolean)
    .sort((a, b) => b.pct - a.pct);
  const rest = langs.filter((l) => !PINNED.includes(l.name));
  const shown = [...pinned, ...rest].slice(0, TOP);
  const leftover = 100 - shown.reduce((a, l) => a + l.pct, 0);

  const rowH = 20;
  const y0 = 78;

  const rows = shown
    .map((l, i) => {
      const y = y0 + i * rowH;
      const color = LANG_COLOR[l.name] ?? "#7D8590";
      const w = Math.max(2, (l.pct / 100) * trackW);
      return `
  <g>
    <circle cx="${PAD + 2.5}" cy="${y - 3.5}" r="2.5" fill="${color}"/>
    <text x="${PAD + 12}" y="${y}" font-family="${T.font}" font-size="11" font-weight="500"
          fill="#C9D3DF">${esc(l.name)}</text>
    <text x="${W - PAD}" y="${y}" text-anchor="end" font-family="${T.mono}" font-size="10"
          fill="${T.dim}">${l.pct.toFixed(1)}%</text>
    <rect x="${PAD}" y="${y + 4}" width="${trackW}" height="3" rx="1.5" fill="${T.rule}"/>
    <rect x="${PAD}" y="${y + 4}" width="${w.toFixed(1)}" height="3" rx="1.5" fill="${color}" opacity=".85"/>
  </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"
     role="img" aria-labelledby="t2 d2">
  <title id="t2">Top languages for ${esc(USER)}</title>
  <desc id="d2">Language share by bytes across ${repoCount} original repositories.</desc>
  <defs>
    <linearGradient id="lbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${T.bg0}"/><stop offset="1" stop-color="${T.bg1}"/>
    </linearGradient>
    <linearGradient id="lline" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#DEA584" stop-opacity=".85"/>
      <stop offset=".55" stop-color="#3178C6" stop-opacity=".18"/>
      <stop offset="1" stop-color="#3178C6" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="url(#lbg)" stroke="${T.edge}"/>
  <rect x="14" y="0" width="${W - 28}" height="2" rx="1" fill="url(#lline)"/>

  <text x="${PAD}" y="38" font-family="${T.font}" font-size="10" font-weight="600"
        fill="${T.dim}" letter-spacing="1.8">TOP LANGUAGES</text>
  <text x="${W - PAD}" y="38" text-anchor="end" font-family="${T.mono}" font-size="9.5"
        fill="${T.faint}">${repoCount} repos · ${(bytes / 1e6).toFixed(1)} MB</text>

  <line x1="${PAD}" y1="54" x2="${W - PAD}" y2="54" stroke="${T.rule}"/>
  ${rows}

  <text x="${PAD}" y="${H - 12}" font-family="${T.font}" font-size="9" fill="${T.faint}"
        letter-spacing=".3">share by bytes · ${leftover.toFixed(1)}% across ${langs.length - shown.length} other languages</text>
</svg>
`;
}

// ---------------------------------------------------------------- main
const data = await collect();
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "github-stats.svg"), statsCard(data));
fs.writeFileSync(path.join(OUT, "top-languages.svg"), langsCard(data));
console.log(
  `wrote assets/github-stats.svg + assets/top-languages.svg ` +
    `(${data.repoCount} repos, ${nf(data.stats.commits)} commits, ${data.langs.length} languages)`,
);
