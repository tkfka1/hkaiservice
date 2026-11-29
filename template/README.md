# 새 서비스 시작 템플릿 (hkaiservice)

이 폴더를 그대로 복사하면 바로 동작하는 화면이 나옵니다. 빌드나 설치는 필요 없습니다.

```sh
npx degit tkfka1/hkaiservice/template my-service
cd my-service
npx http-server .   # 또는 index.html을 브라우저로 열기
```

들어 있는 것:

| 파일 | 내용 |
| --- | --- |
| `index.html` | 앱 셸(사이드바, 메인, AI 채팅). CSS와 JS는 CDN에서 불러옵니다 |
| `AGENTS.md` | Claude·Cursor·Codex가 읽는 규칙. 디자인 시스템 문서를 URL로 읽게 합니다 |
| `CLAUDE.md` | `AGENTS.md`를 불러옵니다 |

바꿀 곳:

1. 사이드바의 서비스 이름과 메뉴
2. `.hk-main__title`과 `.hk-content` 안의 내용
3. 맨 아래 `<script>`의 채팅 처리: 메시지를 API로 보내고 답을 `.hk-chat__log`에 넣습니다. 흐름은 [AI 채팅 패턴](https://github.com/tkfka1/hkaiservice/blob/main/docs/patterns/ai-chat.md)을 따릅니다.

AI에게는 이렇게 요청하면 됩니다.

> 이 템플릿으로 "팀원 관리" 화면을 만들어 줘. 목록, 초대 대화상자, 빈 상태를 포함해.
