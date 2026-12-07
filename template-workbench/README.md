# 업무 도구 시작 템플릿 (hkaiservice 워크벤치)

에이전트, 작업, 티켓처럼 살아 있는 항목을 많이 다루는 도구를 위한 시작 폴더입니다. 촘촘한 밀도(`data-density="compact"`)와 목록|상세 셸(`data-hk-right="detail"`)로 시작합니다. 빌드나 설치는 필요 없습니다.

```sh
npx degit tkfka1/hkaiservice/template-workbench my-tool
cd my-tool
npx http-server .   # 또는 index.html을 브라우저로 열기
```

| 파일 | 내용 |
| --- | --- |
| `index.html` | 사이드바, 상태 필터, 검색 줄, 상태 카드 보드, 상세 창, 명령 팔레트(⌘K). CSS와 JS는 CDN에서 불러옵니다 |
| `app.js` | 카드를 누르면 상세 열기, 단축키(`/`, `Esc`) 등록 예시 |
| `AGENTS.md`, `CLAUDE.md` | AI 코딩 에이전트가 디자인 시스템 규칙을 따르게 하는 파일 |

바꿀 곳:

1. 사이드바 메뉴와 서비스 이름
2. 보드의 샘플 카드를 실제 데이터로 그리기 (`.hk-card--object`, `data-status`)
3. 상세 창(`.hk-detail`) 내용과 `app.js`의 열기/보내기 처리

넉넉한 화면이 필요하면 `<html>`의 `data-density="compact"`를 지우면 됩니다. 패턴 설명: [워크벤치 패턴](https://github.com/tkfka1/hkaiservice/blob/main/docs/patterns/workbench.md)
