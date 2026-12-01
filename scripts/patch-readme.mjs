import fs from "node:fs";

const p = "README.md";
let md = fs.readFileSync(p, "utf8");

const oldBlock = /<p align="left">\s*\n\s*<img src="https:\/\/github-readme-stats\.vercel\.app[\s\S]*?<\/p>/;

const newBlock = `<p align="center">
  <a href="https://github.com/BTF-Kabir-2020"><img src="./assets/github-stats.svg" alt="GitHub stats: commits, pull requests, reviews, repositories, stars, followers" width="48%" /></a>&nbsp;<a href="https://github.com/BTF-Kabir-2020?tab=repositories"><img src="./assets/top-languages.svg" alt="Top languages by repository bytes" width="48%" /></a>
</p>`;

if (!oldBlock.test(md)) {
  console.error("target block not found — aborting");
  process.exit(1);
}
md = md.replace(oldBlock, newBlock);

// trailing newline hygiene
if (!md.endsWith("\n")) md += "\n";
fs.writeFileSync(p, md, "utf8");
console.log("README updated; vercel refs left:", (md.match(/github-readme-stats/g) || []).length);
