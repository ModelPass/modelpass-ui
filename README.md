<p align="center">
  <img src="docs/banner.png" width="100%" alt="ModelPass UI">
</p>

<p align="center">
  <strong>简体中文</strong> &nbsp;·&nbsp; <a href="README.en.md">English</a> &nbsp;·&nbsp; <a href="README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="docs/license-badge.svg" alt="Apache-2.0"></a>
  <a href="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml"><img src="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="package.json"><img src="docs/version.svg" alt="v0.2.0"></a>
</p>

# ModelPass UI

**给 Codex 和 Claude Code 的网页设计 Skill。** 从访客要做的选择出发，安排页面层级、交互状态和移动端布局。

拿订阅页来说，年付折合每月 ¥30，今天实际要付 ¥360。ModelPass UI 把这两个数字放在各自该出现的位置，让人点下按钮前就能核对。

[**下载 ZIP**](https://github.com/ModelPass/modelpass-ui/archive/refs/heads/main.zip)　·　[快速上手](#快速上手)　·　[查看 Skill](skills/modelpass-ui/SKILL.md)　·　[桌面预览](docs/preview.png)

<p align="center">
  <img src="docs/compare.png" alt="同一份交互样例。左侧选中月付，右侧切换到年付与深色模式。金额为演示数据。" width="100%">
  <br><sub>同一份交互样例。左侧选中月付，右侧切换到年付与深色模式。金额为演示数据。</sub>
</p>

## 快速上手

解压 ZIP，在项目根目录打开终端。使用 Node.js 22.14 或更高版本，选择你正在使用的客户端执行一条命令。

| 客户端 | 安装到当前用户 | 安装目录 |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `node scripts/skill.mjs install codex` | `~/.agents/skills/modelpass-ui/` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `node scripts/skill.mjs install claude` | `~/.claude/skills/modelpass-ui/` |

也可把 [modelpass-ui](skills/modelpass-ui) 文件夹直接复制到对应的 `skills` 目录。只用一种安装方式。脚本遇到同名文件夹会退出，原有内容会保留。

重新打开会话，试试这句提示词。

> 用 $modelpass-ui 设计一个订阅页。月付 ¥39，年付 ¥360。展示年付折合月价和实际扣款额，切换周期时同步更新订单。保留售罄方案，并在 390 像素宽度下检查。

## 从选购到核对订单

在解压目录用浏览器打开 [starter.html](skills/modelpass-ui/assets/starter.html)，无需登录。切换周期，再点击「核对订单」。这个示例不会创建真实订单或扣款。

| 访客关心的问题 | 设计处理 | 对应文件 |
| --- | --- | --- |
| 两个方案差多少钱？ | 年付旁边同时给出月均价和一年节省的金额。 | [交互样例](skills/modelpass-ui/assets/starter.html) |
| 今天要付多少？ | 把本次合计放在按钮上方。订单预览沿用所选周期和金额。 | [交易状态](skills/modelpass-ui/references/flows.md) |
| 手机或深色模式下还能看清吗？ | 用语义颜色和可见的选中标记表达状态，检查键盘焦点与换行。 | [样式变量](skills/modelpass-ui/assets/tokens.css) · [验收清单](skills/modelpass-ui/references/acceptance.md) |

## 设计参考与评估

[中文手册](skills/modelpass-ui/references/zh-CN/method.md) 和 [English handbook](skills/modelpass-ui/references/en/method.md) 覆盖页面类型、组件、性能和常见反例。设计商品目录、账号页或工作台时，先从 [SKILL.md](skills/modelpass-ui/SKILL.md) 选择场景。

[三套评估题](skills/modelpass-ui/evals) 包含登录页、商店首页和条款页。`npm test` 检查安装、备份、插件清单和评估文件完整性。生成页面的质量需要结合评分标准单独评审。

<details>
<summary>项目级安装、检查状态与卸载</summary>

在命令末尾加上已存在的工程路径即可限定到一个项目。检查和卸载时传入相同路径。把 `codex` 换成 `claude` 可管理 Claude Code 安装。

```sh
node scripts/skill.mjs install codex ./my-project
node scripts/skill.mjs status codex ./my-project
node scripts/skill.mjs remove codex ./my-project
```

卸载时会把目录移到同级配置目录中备份。升级时先移出旧版本，再从新版本执行安装。仓库还提供 [Claude Code 插件清单](.claude-plugin/plugin.json) 和[本地市场清单](.claude-plugin/marketplace.json)。

</details>

## 许可与来源

本项目基于 [suzhe-ui](https://github.com/suzhe-ai/suzhe-ui/tree/3ec71dac38d7d35eb5563e7cb427f0baafe7d551) 独立开发，采用 [Apache License 2.0](LICENSE)。[原作者署名](NOTICE)和[修改记录](CHANGES.md)随源码提供。项目与上游及客户端厂商无隶属或背书关系。

---

<p align="center">
  <a href="https://github.com/ModelPass/modelpass-antigravity">ModelPass for Antigravity</a> &nbsp;·&nbsp; <a href="https://github.com/ModelPass/modelpass-codex">ModelPass for Codex</a>
</p>
