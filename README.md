# hkaiservice

AI 서비스용 기본 디자인 시스템입니다. 토스 같은 한국 앱 스타일(회색 바탕 위 흰 패널, 큰 글씨, 둥근 모서리, 선 없는 화면)을 따릅니다. 사람보다 **Claude 같은 AI 코딩 에이전트가 읽고 그대로 따르도록** 만들었습니다.

- **앱 셸 하나로 시작합니다.** 데스크톱은 왼쪽 사이드바, 가운데 메인, 오른쪽 AI 채팅입니다. 모바일은 왼쪽 위 햄버거 메뉴, 메인, 아래쪽 채팅입니다.
- **토큰만 씁니다.** 색, 간격, 글꼴, 모서리, 그림자, 모션이 모두 `--hk-*` CSS 변수입니다. 라이트/다크 테마와 WCAG AA 대비를 CI에서 검사합니다.
- **AI가 읽는 문서가 함께 있습니다.** [`DESIGN.md`](DESIGN.md)(Google DESIGN.md 형식), 앱의 AGENTS.md에 붙여 넣는 스니펫, Claude Code 스킬, Cursor 규칙, `llms.txt`가 들어 있습니다.
- **빌드 없이 씁니다.** CSS 파일 하나와 JS 파일 하나(의존성 없음)를 불러오면 됩니다.

데모: https://tkfka1.github.io/hkaiservice/

| 데스크톱 (1440px) | 모바일 (390px) |
| --- | --- |
| ![데스크톱 화면](docs/images/wide-light.png) | ![모바일 화면](docs/images/compact-peek.png) |

## 빠른 시작

### 1. 템플릿으로 새 서비스 시작 (가장 쉬움)

```sh
npx degit tkfka1/hkaiservice/template my-service
```

`my-service/`에 바로 동작하는 화면(`index.html`)과 AI 에이전트 규칙(`AGENTS.md`, `CLAUDE.md`)이 생깁니다. 빌드나 설치는 필요 없습니다. 저장소 전체를 복사하려면 GitHub의 **Use this template** 버튼을 누릅니다.

업무 도구(에이전트, 작업, 티켓 목록처럼 항목이 많은 화면)라면 촘촘한 밀도와 목록|상세 셸로 시작하는 템플릿을 씁니다.

```sh
npx degit tkfka1/hkaiservice/template-workbench my-tool
```

### 2. 기존 페이지에 불러오기

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/tkfka1/hkaiservice@v0.5.1/dist/hkaiservice.css">
<script src="https://cdn.jsdelivr.net/gh/tkfka1/hkaiservice@v0.5.1/dist/hk.js" defer></script>
```

그다음 [`template/index.html`](template/index.html)의 셸 구조를 그대로 쓰고 `.hk-content` 안만 바꿉니다.

npm 프로젝트에서는 GitHub에서 바로 설치합니다.

```sh
npm install github:tkfka1/hkaiservice#v0.5.1
```

```js
import "hkaiservice/css";      // dist/hkaiservice.css
import "hkaiservice/hk.js";    // 셸 동작 (드로어, 채팅 시트, 탭, 토스트 …)
```

## AI 에이전트에게 알려 주기

1. **앱의 `AGENTS.md`(또는 `CLAUDE.md`)에 스니펫을 붙여 넣습니다.** 항상 읽히는 짧은 색인입니다. npm으로 설치했다면 [`agents/AGENTS.snippet.md`](agents/AGENTS.snippet.md)(로컬 경로), CDN으로 쓴다면 [`agents/AGENTS.snippet.cdn.md`](agents/AGENTS.snippet.cdn.md)(문서를 URL로 읽음)를 씁니다.
2. **(선택) Claude Code 스킬 설치:** `skills/hkaiservice/` 폴더를 프로젝트의 `.claude/skills/hkaiservice/`로 복사합니다. 화면 만들기와 리뷰 절차가 들어 있습니다.
3. **(선택) Cursor:** [`agents/cursor/hkaiservice.mdc`](agents/cursor/hkaiservice.mdc)를 `.cursor/rules/`에 복사합니다.
4. **(선택) 웹으로 읽는 에이전트:** [`llms.txt`](llms.txt)가 문서 색인입니다.

에이전트에게 이렇게 요청하면 됩니다.

> hkaiservice 디자인 시스템으로 "팀원 관리" 화면을 만들어 줘. 목록, 초대 대화상자, 빈 상태를 포함해.

## 들어 있는 것

| 경로 | 내용 |
| --- | --- |
| `DESIGN.md` | 디자인 규칙 전체. 토큰(YAML) + 원칙, 셸, 문구, 해야 할 것과 하지 말 것 |
| `docs/shell.md` | 앱 셸 계약: 마크업, 반응형 모드, 상태, 접근성, JS API |
| `docs/components/` | 컴포넌트별 사용 시점, 마크업, 상태, 접근성, 잘못된 예/올바른 예 |
| `docs/patterns/` | 화면 레시피: 일반 페이지, 설정, 목록-상세, AI 채팅 흐름 |
| `docs/tokens.md` | 모든 `--hk-*` 토큰 표 (자동 생성) |
| `tokens/` | 원본 토큰 (W3C DTCG 2025.10 JSON) |
| `dist/` | 빌드 결과: `hkaiservice.css`, `tokens.css`, `tokens.json`, `hk.js` |
| `template/` | 복사해서 바로 쓰는 시작 폴더 (CDN 사용, AGENTS.md 포함) |
| `template-workbench/` | 업무 도구용 시작 폴더 (촘촘한 밀도, 목록·상세 셸) |
| `examples/` | 컴포넌트 모음, 설정 화면, 워크벤치(목록·상세 도구), 저장소 안에서 쓰는 시작 화면 |
| `docs/research/` | 설계 근거로 삼은 조사 노트와 출처 |

### 촘촘한 도구 화면 (워크벤치)

에이전트, 작업, 티켓처럼 살아 있는 항목을 많이 다루는 도구라면 `<html data-density="compact">`와 목록|상세 셸(`data-hk-right="detail"`)을 씁니다. 상태 카드, 명령 팔레트(⌘K), 단축키(?), 권한 요청 카드, 도구 묶음, 대기 메시지가 들어 있습니다. 예시: [`examples/workbench.html`](examples/workbench.html) · 데모: https://tkfka1.github.io/hkaiservice/examples/workbench.html

### 테마

색 테마 6가지(클래식 블루 기본, 세이지, 비바 마젠타, 베리 페리, 모카, 그래파이트. 팬톤 올해의 색 계열을 참고한 차분한 색)를 고를 수 있습니다. 라이트·다크 모드와 따로 동작하고, 모든 조합이 글자 대비 기준(WCAG AA)을 통과합니다.

```html
<html lang="ko" data-accent="sage">
```

전체 기본 색은 30개뿐이고 연한 색은 이 색들을 섞어 만듭니다. 사용자가 직접 바꾸게 하려면 `HK.accent.set("mocha")`을 쓰거나 테마 선택기(`.hk-swatches`)를 넣습니다. 자세한 내용은 [`docs/theming.md`](docs/theming.md)에 있습니다.

### 반응형 모드

| 모드 | 너비 | 사이드바 | 채팅 |
| --- | --- | --- | --- |
| wide | 1200px 이상 | 왼쪽 고정 256px (접기 가능) | 오른쪽 384px 떠 있는 카드 (닫기 가능) |
| medium | 900–1199px | 햄버거로 여는 드로어 | 오른쪽 336px |
| compact | 900px 미만 | 햄버거로 여는 드로어 | 아래쪽 고정, 위로 펼침 |

## 개발

```sh
npm install
npm run build      # tokens → dist/, DESIGN.md 토큰, docs/tokens.md 동기화
npm test           # 생성 파일 최신 여부, 대비, Stylelint, design.md lint
npm run serve      # http://localhost:4173
npm run test:e2e   # Playwright로 1440 / 1024 / 390px 셸 동작 검사
```

토큰은 `tokens/*.tokens.json`에서만 고칩니다. 규칙은 [`AGENTS.md`](AGENTS.md)에 있습니다.

## English summary

hkaiservice is a Korean-first base design system for AI services, written so coding agents (Claude Code, Cursor, Codex) generate consistent UI. It ships one app shell (sidebar | main | chat; on mobile a hamburger drawer and a bottom-docked chat), `--hk-*` CSS tokens built from W3C DTCG JSON, plain CSS components, a dependency-free `hk.js`, and agent-facing docs: `DESIGN.md` (Google format), an AGENTS.md snippet, a Claude Code skill, a Cursor rule and `llms.txt`.

## 라이선스와 서드파티

- hkaiservice: [MIT](LICENSE)
- Pretendard 글꼴: SIL Open Font License 1.1. 이 저장소에 포함하지 않고 CDN에서 불러옵니다.
- 예시의 아이콘은 이 저장소에서 직접 그린 24px 선 아이콘입니다.
