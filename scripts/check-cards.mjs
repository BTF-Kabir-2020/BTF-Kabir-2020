import fs from "node:fs";
for (const f of ["assets/top-languages.svg", "assets/github-stats.svg"]) {
  const s = fs.readFileSync(f, "utf8");
  const labels = [...s.matchAll(/font-size="11"[^>]*>([^<]+)</g)].map((m) => m[1]);
  const vals = [...s.matchAll(/font-size="25"[^>]*>([^<]+)</g)].map((m) => m[1]);
  const pcts = [...s.matchAll(/text-anchor="end"[^>]*font-size="10"\s+fill="[^"]*">([^<]+)</g)].map((m) => m[1]);
  console.log(f, "->", labels.length ? labels.join(" | ") : "", vals.length ? `values: ${vals.join(",")}` : "", pcts.length ? `pct: ${pcts.join(" ")}` : "");
  console.log("   header:", (s.match(/font-size="9.5"[^>]*>([^<]+)</g) || []).join(" "));
}
