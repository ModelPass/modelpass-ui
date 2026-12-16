<p align="center">
  <img src="docs/banner.png" width="100%" alt="ModelPass UI">
</p>

<p align="center">
  <a href="README.md">简体中文</a> &nbsp;·&nbsp; <a href="README.en.md">English</a> &nbsp;·&nbsp; <strong>日本語</strong> &nbsp;·&nbsp; <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="docs/license-badge.svg" alt="Apache-2.0"></a>
  <a href="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml"><img src="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="package.json"><img src="docs/version.svg" alt="v0.2.0"></a>
</p>

# ModelPass UI

**Codex と Claude Code 向けの Web デザインスキルです。** 利用者が何を選ぶかを起点に、情報の順序や操作時の表示、モバイルのレイアウトを決めます。

たとえば年払いの月額換算は 30 元でも、今日支払うのは 360 元です。サンプルでは、比較用の価格と決済額をそれぞれ必要な場所に表示します。

[**ZIP をダウンロード**](https://github.com/ModelPass/modelpass-ui/archive/refs/heads/main.zip)　·　[使い方](#使い方)　·　[スキルの内容](skills/modelpass-ui/SKILL.md)　·　[PC 版の表示](docs/preview.png)

<p align="center">
  <img src="docs/compare.png" alt="同じサンプルの月払いと年払い。左はライトモード、右はダークモードです。金額はデモ用です。" width="100%">
  <br><sub>同じサンプルの月払いと年払い。左はライトモード、右はダークモードです。金額はデモ用です。</sub>
</p>

## 使い方

ZIP を展開し、ルートディレクトリで使うクライアントに合わせてコマンドを 1 つ実行します。Node.js 22.14 以降が必要です。

| クライアント | インストール | 保存先 |
| --- | --- | --- |
| Codex | `node scripts/skill.mjs install codex` | `~/.agents/skills/modelpass-ui/` |
| Claude Code | `node scripts/skill.mjs install claude` | `~/.claude/skills/modelpass-ui/` |

[スキルのフォルダ](skills/modelpass-ui) を該当する `skills` ディレクトリに直接コピーする方法もあります。同名のフォルダがある場合、スクリプトは上書きせずに終了します。

新しいセッションで次のように依頼できます。

> $modelpass-ui で、月払い 39 元と年払い 360 元を選べるページを作成してください。月額換算と今回の支払額を示し、選択に合わせて合計を更新してください。売り切れのプランも残し、幅 390 px で確認してください。

## サンプルを試す

展開した [starter.html](skills/modelpass-ui/assets/starter.html) をブラウザで開きます。支払い周期を変更し、「核对订单」で合計を確認します。中国語のデモ画面で、実際の注文や決済は発生しません。

- **料金の比較**　年払いの月額換算と年間の節約額を並べます。[取引の状態](skills/modelpass-ui/references/flows.md) も参照してください。
- **表示の確認**　選択中のマーク、キーボードのフォーカス、スマートフォンでの折り返しを [CSS 変数](skills/modelpass-ui/assets/tokens.css) と照らし合わせます。

## 資料と管理

[英語版](skills/modelpass-ui/references/en/method.md) と [中国語版](skills/modelpass-ui/references/zh-CN/method.md) のガイド、ログイン画面、ストアのトップページ、利用規約の [評価課題](skills/modelpass-ui/evals) を収録しています。`npm test` でインストールや評価用ファイルを検証し、画面の品質は採点基準に沿って確認します。

特定のプロジェクトだけで使う場合は、コマンドの末尾に既存のプロジェクトのパスを追加します。`install` を `status` に変えると状態を確認でき、`remove` に変えるとバックアップを残して削除できます。アップデート時は旧版を外してから新版をインストールします。

## ライセンスと出典

[suzhe-ui](https://github.com/suzhe-ai/suzhe-ui/tree/3ec71dac38d7d35eb5563e7cb427f0baafe7d551) をベースに独自に開発し、[Apache License 2.0](LICENSE) で配布しています。[原著者の表示](NOTICE) と [変更内容](CHANGES.md) をご確認ください。原著者やクライアント提供元の公式製品ではありません。

---

<p align="center">
  <a href="https://github.com/ModelPass/modelpass-antigravity">ModelPass for Antigravity</a> &nbsp;·&nbsp; <a href="https://github.com/ModelPass/modelpass-codex">ModelPass for Codex</a>
</p>
