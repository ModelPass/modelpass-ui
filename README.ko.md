<p align="center">
  <img src="docs/banner.png" width="100%" alt="ModelPass UI">
</p>

<p align="center">
  <a href="README.md">简体中文</a> &nbsp;·&nbsp; <a href="README.en.md">English</a> &nbsp;·&nbsp; <a href="README.ja.md">日本語</a> &nbsp;·&nbsp; <strong>한국어</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="docs/license-badge.svg" alt="Apache-2.0"></a>
  <a href="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml"><img src="https://github.com/ModelPass/modelpass-ui/actions/workflows/check.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="package.json"><img src="docs/version.svg" alt="v0.2.0"></a>
</p>

# ModelPass UI

**Codex와 Claude Code를 위한 웹 디자인 스킬입니다.** 사용자가 어떤 결정을 내려야 하는지 먼저 파악하고, 그에 맞게 정보 순서와 상호 작용, 모바일 화면을 설계합니다.

연간 요금제를 월 단위로 환산하면 30위안이지만 오늘 결제할 금액은 360위안입니다. 예제에서는 두 숫자를 각각 비교와 결제에 필요한 위치에 표시합니다.

[**ZIP 다운로드**](https://github.com/ModelPass/modelpass-ui/archive/refs/heads/main.zip)　·　[시작하기](#시작하기)　·　[스킬 보기](skills/modelpass-ui/SKILL.md)　·　[데스크톱 미리 보기](docs/preview.png)

<p align="center">
  <img src="docs/compare.png" alt="같은 예제에서 왼쪽은 월간 결제와 라이트 모드, 오른쪽은 연간 결제와 다크 모드입니다. 금액은 예시입니다." width="100%">
  <br><sub>같은 예제에서 왼쪽은 월간 결제와 라이트 모드, 오른쪽은 연간 결제와 다크 모드입니다. 금액은 예시입니다.</sub>
</p>

## 시작하기

ZIP 파일을 풀고 최상위 폴더에서 사용할 클라이언트에 맞는 명령을 하나 실행하세요. Node.js 22.14 이상이 필요합니다.

| 클라이언트 | 사용자 계정에 설치 | 설치 경로 |
| --- | --- | --- |
| Codex | `node scripts/skill.mjs install codex` | `~/.agents/skills/modelpass-ui/` |
| Claude Code | `node scripts/skill.mjs install claude` | `~/.claude/skills/modelpass-ui/` |

[스킬 폴더](skills/modelpass-ui)를 해당 `skills` 폴더에 직접 복사해도 됩니다. 설치 프로그램은 같은 이름의 폴더가 있으면 덮어쓰지 않고 종료합니다.

새 세션을 연 다음 이렇게 요청해 보세요.

> $modelpass-ui 로 월 39위안과 연 360위안 중 하나를 선택하는 구독 페이지를 만들어 주세요. 월 환산 금액과 오늘 결제할 총액을 구분하고, 선택에 따라 주문 내용을 갱신해 주세요. 품절된 요금제도 표시하고 390px 너비에서 확인해 주세요.

## 결제 예제 살펴보기

압축을 푼 폴더에서 [starter.html](skills/modelpass-ui/assets/starter.html)을 브라우저로 여세요. 결제 주기를 바꾸고 「核对订单」을 눌러 총액을 확인할 수 있습니다. 중국어로 된 예제이며 실제로 주문되거나 결제되지는 않습니다.

- **가격 비교**　연간 요금제에 월 환산 금액과 연간 절약 금액을 함께 표시합니다. [거래 상태](skills/modelpass-ui/references/flows.md)도 확인하세요.
- **화면 검토**　선택 표시와 키보드 포커스, 모바일 줄바꿈을 [CSS 변수](skills/modelpass-ui/assets/tokens.css)와 함께 살펴보세요.

## 참고 자료와 관리

[영어 가이드](skills/modelpass-ui/references/en/method.md)와 [중국어 가이드](skills/modelpass-ui/references/zh-CN/method.md)를 제공합니다. [평가 과제](skills/modelpass-ui/evals)는 로그인, 쇼핑몰 홈, 이용 약관 화면을 다룹니다. `npm test`로 설치 동작과 평가 파일을 검사하며, 생성된 페이지는 채점표를 이용해 별도로 평가합니다.

한 프로젝트에서만 사용하려면 명령 끝에 기존 프로젝트 경로를 추가하세요. 같은 경로에서 `install` 대신 `status`를 쓰면 설치 상태를 확인할 수 있고, `remove`를 쓰면 백업을 남기고 제거합니다. 업데이트할 때는 이전 버전을 제거한 뒤 새 버전을 설치하세요.

## 라이선스 및 출처

[suzhe-ui](https://github.com/suzhe-ai/suzhe-ui/tree/3ec71dac38d7d35eb5563e7cb427f0baafe7d551)를 기반으로 독립적으로 개발한 프로젝트입니다. [Apache License 2.0](LICENSE)에 따라 배포합니다. [원저작자 표기](NOTICE)와 [변경 내용](CHANGES.md)을 참고하세요. 원저작자 및 클라이언트 제공업체와 제휴 관계가 없습니다.

---

<p align="center">
  <a href="https://github.com/ModelPass/modelpass-antigravity">ModelPass for Antigravity</a> &nbsp;·&nbsp; <a href="https://github.com/ModelPass/modelpass-codex">ModelPass for Codex</a>
</p>
