# ModelPass UI

面向中文产品网站、数字商品选购、账号和工作台的设计 Skill。用访客接下来要做的决定组织页面，配套 CSS 变量、交易状态表和浏览器验收用例。

本项目采用 [Apache License 2.0](LICENSE)。[作者与来源](NOTICE) · [相对上游的修改](CHANGES.md)

![演示订阅页，可切换周期与深浅色](docs/preview.png)

打开 [交互样例](skills/modelpass-ui/assets/starter.html) 可离线切换月付与年付、核对合计并预览订单。金额是演示数据。

## 安装

把 `skills/modelpass-ui` 整个文件夹复制到下表对应目录。复制后的入口应是 `…/skills/modelpass-ui/SKILL.md`。也可用 Node.js 22.14 以上版本，在项目根目录执行一条命令。

| 客户端 | 用户级目录 | 安装命令 |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/` | `node scripts/skill.mjs install codex` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/` | `node scripts/skill.mjs install claude` |

只在一个工程里使用时，在命令后追加已存在的工程路径。已存在同名目录时脚本会退出。请只选一种安装方式，避免同名 Skill 重复出现。仓库也包含 Claude Code 的本地插件和市场清单。

重新打开会话，试着输入下面这句。

> 用 $modelpass-ui 设计订阅目录。月付和年付并排显示，说明年付实收额与折算价格，再用手机宽度检查。把临时缺货的方案保留在列表里。

把命令里的 `install` 换成 `status` 可检查安装，换成 `remove` 可将整个目录移出 skills，原文件会保存在同级配置目录里。项目级安装需传入相同路径。升级时可先移出旧版本，再安装新版本。

## 二次开发

- 从 [SKILL.md](skills/modelpass-ui/SKILL.md) 调整触发描述和页面分类。其余细节按需放在 references 下。
- 在 [tokens.css](skills/modelpass-ui/assets/tokens.css) 修改视觉变量，再打开样例确认深浅色、金额换行和焦点样式。
- `npm test` 不需要先安装依赖。自动检查插件清单、引用、安装冲突和备份。生成质量需结合[试题与验收表](skills/modelpass-ui/references/acceptance.md) 检查。


## 参考与验收

0.2.0 收录了 [中文](skills/modelpass-ui/references/zh-CN/method.md) 和 [英文](skills/modelpass-ui/references/en/method.md) 的页面类型、组件、性能、方案反例、验收清单与样式变量。两组选材保留原作语境，ModelPass 默认使用自己的交互样例和交易规范。上游登录页、商店首页与条款页三套题保留在 [evals](skills/modelpass-ui/evals)。每个目录包含独立任务、预期结果与人工评分要点。测试脚本只核对评估材料完备性。

## 许可与来源

Apache-2.0，见 [LICENSE](LICENSE)、[NOTICE](NOTICE) 和 [CHANGES.md](CHANGES.md)。基于 [suzhe-ui](https://github.com/suzhe-ai/suzhe-ui/tree/3ec71dac38d7d35eb5563e7cb427f0baafe7d551)，独立维护，与上游及厂商无隶属关系。
