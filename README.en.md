<p align="center">
  <img src="docs/banner.png" width="100%" alt="ModelPass UI">
</p>

<p align="center">
  <a href="README.md">简体中文</a> &nbsp;·&nbsp; <strong>English</strong> &nbsp;·&nbsp; <a href="README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="docs/license-badge.svg" alt="Apache-2.0"></a>
  <a href="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml"><img src="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="package.json"><img src="docs/version.svg" alt="v0.2.0"></a>
</p>

# ModelPass UI

**A web design skill for Codex and Claude Code.** Start with the decision a visitor needs to make, then design the layout, interaction states and mobile view around it.

An annual subscription might cost ¥30 per month on average. The checkout still needs to show the ¥360 due today. The included demo shows where each amount belongs.

[**Download ZIP**](https://github.com/ModelPass/modelpass-ui/archive/refs/heads/main.zip)　·　[Quick start](#quick-start)　·　[Read the skill](skills/modelpass-ui/SKILL.md)　·　[Desktop preview](docs/preview.png)

<p align="center">
  <img src="docs/compare.png" alt="One interactive example. Monthly billing in light mode on the left, annual billing in dark mode on the right. Prices are illustrative." width="100%">
  <br><sub>One interactive example. Monthly billing in light mode on the left, annual billing in dark mode on the right. Prices are illustrative.</sub>
</p>

## Quick start

Extract the ZIP and run one command from its root with Node.js 22.14 or later.

| Client | Install for this user | Destination |
| --- | --- | --- |
| Codex | `node scripts/skill.mjs install codex` | `~/.agents/skills/modelpass-ui/` |
| Claude Code | `node scripts/skill.mjs install claude` | `~/.claude/skills/modelpass-ui/` |

You can also copy [the skill folder](skills/modelpass-ui) into the corresponding `skills` directory. Pick one method. The installer leaves an existing folder untouched.

Start a new session and try this prompt.

> Use $modelpass-ui to design a subscription page with monthly billing at ¥39 or annual billing at ¥360. Show the monthly equivalent and the amount due today. Update the order as the selection changes, keep sold-out plans visible and check the page at 390 px.

## Try the checkout

Open [starter.html](skills/modelpass-ui/assets/starter.html) locally. Change the billing period, toggle the theme and review the order. This Chinese-language demo creates no orders and takes no payments.

| Design question | What to inspect |
| --- | --- |
| What does the customer save? | Check the monthly equivalent and the yearly saving in the [example](skills/modelpass-ui/assets/starter.html). |
| How much is due today? | Compare the amount above the button with the order preview. See [transaction states](skills/modelpass-ui/references/flows.md). |
| Can I tell which option is selected? | Review the focus indicator, checkmark and mobile wrapping with the [CSS tokens](skills/modelpass-ui/assets/tokens.css). |

## Guides and evaluation

Begin with [SKILL.md](skills/modelpass-ui/SKILL.md). The [English](skills/modelpass-ui/references/en/method.md) and [Chinese](skills/modelpass-ui/references/zh-CN/method.md) guides cover layouts, components, performance and examples to avoid. The [three evaluation tasks](skills/modelpass-ui/evals) cover a login screen, a store homepage and a terms page. `npm test` checks the installer, backups, manifests and evaluation files. Rate generated designs separately with the supplied rubrics.

## Manage an installation

Append an existing project path to limit installation to that project. Use the same path for `status` and `remove`. Replace `codex` with `claude` for Claude Code.

```sh
node scripts/skill.mjs install codex ./my-project
node scripts/skill.mjs status codex ./my-project
node scripts/skill.mjs remove codex ./my-project
```

Removal moves the old folder to a backup next to the skills directory. To upgrade, remove the previous version and install from the new checkout. Claude Code [plugin](.claude-plugin/plugin.json) and [marketplace](.claude-plugin/marketplace.json) manifests are included.

## License and credits

Based on [suzhe-ui](https://github.com/suzhe-ai/suzhe-ui/tree/3ec71dac38d7d35eb5563e7cb427f0baafe7d551) and independently maintained under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) and [changes](CHANGES.md) for attribution and modifications. This project is independent of the original authors and client vendors.

---

<p align="center">
  <a href="https://github.com/ModelPass/modelpass-antigravity">ModelPass for Antigravity</a> &nbsp;·&nbsp; <a href="https://github.com/ModelPass/modelpass-codex">ModelPass for Codex</a>
</p>
