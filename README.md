# Pouya Ghourchiani

**Mohammad Pouya Ghourchiani** · aka BTF Kabir · The Persian Rust Father 🦀 · Full-Stack & Infrastructure Engineer · TypeScript · Rust · NestJS · Next.js

CTO at [Amen Security](https://amensecurity.ca) · Site: [ghourchiani.ir](https://ghourchiani.ir) · Surname page: [Ghourchiani](https://ghourchiani.ir/ghourchiani)

I build production web platforms end-to-end — API, web, auth, deploy — and reach for Rust where it fits: control planes, CLIs, and developer tooling.

---

## What I Build

- **Full-stack platforms** — TypeScript, React, Next.js, NestJS
- **Systems & infrastructure tooling** — Rust, Axum, CLIs, control planes
- **Backend & APIs** — REST, authentication, RBAC, databases, real-time systems
- **Infrastructure** — Linux, Docker, Nginx, PostgreSQL, Redis, CI/CD
- **Restricted-network tooling** — mirrors, installers, gateways, and systems designed around unreliable egress
- **Developer tooling** — extensions, automation, DX-focused utilities

---

## Now

- **[Pomra](https://github.com/Ghourchiani/pomra)** — Local Evidence→Verdict CLI for payment webhooks (Go) — org project under [Ghourchiani](https://github.com/Ghourchiani). Docker: `ghcr.io/ghourchiani/pomra:0.1.0` · [releases](https://github.com/Ghourchiani/pomra/releases)
- **[NebulaGrid](https://github.com/BTF-Kabir-2020/NebulaGrid)** — Open-source infrastructure control plane — Rust/Axum gateway with a React dashboard for servers, containers, VMs, Kubernetes, and storage. [wiki](https://github.com/BTF-Kabir-2020/NebulaGrid/wiki) · [status & roadmap](https://github.com/BTF-Kabir-2020/NebulaGrid#status)
- **[aurum-rs](https://github.com/BTF-Kabir-2020/aurum-rs)** — Financial market intelligence engine in Rust — real XAU/USD data, transparent rule-based BUY/SELL/HOLD signals. CLI · REST API · TUI · SQLite. [v0.1.0 release](https://github.com/BTF-Kabir-2020/aurum-rs/releases) with cargo-dist installers
- **[BidiMD](https://github.com/BTF-Kabir-2020/BidiMD)** — RTL-first Markdown preview for VS Code — built for Persian and Arabic developers who shouldn't have to fight the editor. [VS Marketplace](https://marketplace.visualstudio.com/items?itemName=BTF-Kabir.bidimd) · [Open VSX](https://open-vsx.org/extension/BTF-Kabir/bidimd)
- **[dnstt-kit](https://github.com/BTF-Kabir-2020/dnstt-kit)** — Rust operator toolkit for DNSTT — scan large UDP resolver lists and generate client configs. CLI · localhost web UI · SQLite history · FFI scanner core (Python/JNI/Android) · Docker. [v0.1.7 releases](https://github.com/BTF-Kabir-2020/dnstt-kit/releases)
- **[apt-mirror-pro](https://github.com/BTF-Kabir-2020/apt-mirror-pro)** — Ubuntu/Debian APT mirror switcher — speed tests, regional mirrors, DNS helpers, and mirror selection for restricted networks and unreliable egress
- **[wireglass](https://github.com/BTF-Kabir-2020/wireglass)** — Local-only Rust CLI that walks DNS → TCP → TLS (ALPN) → HTTP/2 → HTTP/3 and reports each step as a real, reproducible measurement.
- **[opencode-browser-agent](https://github.com/BTF-Kabir-2020/opencode-browser-agent)** — OpenCode plugin for agent-browser: policy-first browser automation for AI agents (persistent sessions, dev tools, auto-connect). TypeScript.
- **[backend-framework-benchmarks](https://github.com/BTF-Kabir-2020/backend-framework-benchmarks)** — Reproducible local benchmarks of 21 backend frameworks, with raw runs, contract checks, and per-service configurations committed alongside the results.
- **[cargo-rust-network-ir](https://github.com/BTF-Kabir-2020/cargo-rust-network-ir)** — Technical notes and experiments on Cargo & Rust network accessibility under restricted and local network conditions (fa/en).

---

## Open Source

Merged fixes and selected protocol reviews in upstream Rust and JS projects:

- [BurntSushi/ripgrep #3491](https://github.com/BurntSushi/ripgrep/pull/3491) — docs(faq): document Windows path separators and UTF-8 locale
- [containers/aardvark-dns #729](https://github.com/containers/aardvark-dns/pull/729) — contributed a regression test for NODATA behavior on known IPv4-only container names; merged upstream with maintainer follow-up for MX handling.
- nitrojs/nitro [#4442](https://github.com/nitrojs/nitro/pull/4442) · [#4445](https://github.com/nitrojs/nitro/pull/4445) · [#4452](https://github.com/nitrojs/nitro/pull/4452) — docs fixes: `event.url.pathname` in hooks, route-scoped middleware path, `minify: false` for debugging workers
- [biomejs/biome #11007](https://github.com/biomejs/biome/pull/11007) — fix: recognize `forwardRef` named components with ref params
- [watchexec/watchexec #1059](https://github.com/watchexec/watchexec/pull/1059) — docs: quit on `Signal::Terminate`
- [sharkdp/fd #2197](https://github.com/sharkdp/fd/pull/2197) — fix: preserve raw non-UTF-8 filename bytes in piped `--format` output on Unix

### Selected protocol reviews

- [hyperium/hyper #4194](https://github.com/hyperium/hyper/pull/4194#pullrequestreview-5985183513) — review of the HTTP/2 `TE` header fix: confirmed the first-value-only bug and requested a positive test for repeated `TE: trailers` fields; the author added it.
- [hyperium/hyper #4217](https://github.com/hyperium/hyper/pull/4217#pullrequestreview-5973757605) — review of HTTP/2 `100 Continue` support: checked RFC 9113 §8.8.5 and the pinned `h2` API, and flagged a scheduler-dependent test.

### Open

- [rust-lang/rust-clippy #17916](https://github.com/rust-lang/rust-clippy/pull/17916) — fix: `single_component_path_imports` FP when used via `crate::` / `super::` — open, awaiting review.

---

## Stack

`TypeScript`  `React`  `Next.js`  `NestJS`  `Node.js`  `Rust`  `Axum`  `Go`  `Docker`  `Postgres`  `Redis`  `nginx`

---

## Engineering Philosophy

I prefer:

- simple architecture over accidental complexity
- boring infrastructure over fragile infrastructure
- measurable behavior over assumptions
- upstream contributions over isolated reinvention
- tools that survive real-world constraints over tools that only work in demos

And when a problem doesn't fit the mainstream path — build the missing piece.

---

## Find Me

[![Site](https://img.shields.io/badge/ghourchiani.ir-0B1220?style=flat-square&logo=googlechrome&logoColor=white)](https://ghourchiani.ir)
[![Blog](https://img.shields.io/badge/Blog-FF7139?style=flat-square&logo=rss&logoColor=white)](https://ghourchiani.ir/blog)
[![CV](https://img.shields.io/badge/CV-Pouya_Ghourchiani-1565C0?style=flat-square)](https://github.com/BTF-Kabir-2020/BTF-Kabir-2020/blob/main/Mohammad_Pouya_Ghourchiani_Full-Stack.pdf)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/irscript_ai)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pouya-gh-56343638b/)
[![X](https://img.shields.io/badge/X-000000?style=flat-square&logo=x&logoColor=white)](https://x.com/Ghourchiani)
[![Amen](https://img.shields.io/badge/Amen_Security-111827?style=flat-square)](https://amensecurity.ca)
[![Discord](https://img.shields.io/badge/Discord-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.com/invite/f7tnJcBZDb)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/@Tekoya-learn)

---

<p align="center">
  <a href="https://github.com/BTF-Kabir-2020"><img src="./assets/github-stats.svg" alt="GitHub stats: commits, pull requests, reviews, repositories, stars, followers" width="48%" /></a>&nbsp;<a href="https://github.com/BTF-Kabir-2020?tab=repositories"><img src="./assets/top-languages.svg" alt="Top languages by repository bytes" width="48%" /></a>
</p>
