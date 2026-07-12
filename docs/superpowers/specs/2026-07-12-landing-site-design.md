# SnapScreen 랜딩 사이트 설계

- **작성일:** 2026-07-12
- **도메인:** https://snapscreen.advenoh.pe.kr
- **소개 대상 앱:** `../snapscreen/` — macOS용 오픈소스 스크린샷 캡처·주석 도구
- **참고 구현:** `../mqtt-insight.advenoh.pe.kr/` — 같은 구조의 랜딩(이 사이트의 원본 패턴)

## 목표

snapscreen 데스크톱 앱을 소개하는 **랜딩 페이지 전용** 정적 사이트. 사용자 매뉴얼(docs)은 범위에서 제외한다. 기능 소개 + 다운로드 유도(GitHub Releases)가 핵심.

## 접근법

`mqtt-insight.advenoh.pe.kr`를 통째로 복사한 뒤, docs 파이프라인을 제거하고 랜딩만 남긴 후 snapscreen 콘텐츠·컬러로 교체한다. 검증된 구조·설정(next.config, netlify.toml, i18n 리다이렉트, 테마)을 그대로 재사용하고, 형제 사이트와 구조 일관성을 유지한다.

## 아키텍처 / 스택

mqtt-insight와 동일:

- Next.js (App Router) `output: 'export'` + `trailingSlash: true` → 완전 정적 사이트
- TypeScript, Tailwind(유틸리티) + 커스텀 디자인 토큰(`styles/tokens.css`, `styles/site.css`), 컴포넌트 스타일 prefix는 `ss-`
- next-themes로 라이트/다크 모드
- 배포: Netlify (`netlify.toml`, `npm run build` → `out/` 발행). Google Analytics는 `NEXT_PUBLIC_GA_ID` 환경변수로 옵션 활성화

### 제거 대상 (mqtt-insight 대비)

docs(매뉴얼) 관련 자산을 모두 걷어낸다:

- `content/` 디렉토리 (docs 마크다운)
- `lib/docs.ts` 및 관련 vitest 테스트
- `/docs`, `/ko/docs` 라우트
- 의존성: `gray-matter`, `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-stringify`, `vitest`
- `package.json`의 `test` 스크립트, `vitest.config.ts`

## 라우트 / i18n

- `/` → 영어(기본), `/ko/` → 한국어 — **2개 라우트**
- `<AutoLangRedirect />`: 한국어 OS 로케일이면 최초 1회 `/ko/`로 리다이렉트. 사용자가 EN/KO 토글로 명시 선택하면 `localStorage['ss-lang']`에 저장되어 자동 리다이렉트 비활성
- 랜딩 카피는 타입 강제 딕셔너리: `lib/i18n/en.ts`가 `Dict` 타입 원본, `lib/i18n/ko.ts`는 같은 모양 강제(한쪽만 키 변경 시 컴파일 에러)

## 페이지 섹션

각 섹션은 독립 컴포넌트이며, 카피는 i18n 딕셔너리에서 주입한다. 각 컴포넌트는 하나의 명확한 목적을 갖고 독립적으로 이해·수정 가능해야 한다.

1. **Hero** — 앱 아이콘 + 태그라인("free, open-source screenshot capture & annotation tool for macOS") + GitHub Releases 다운로드 CTA + 대표 스크린샷(home)
2. **Features** — 캡처(영역/윈도우/전체) / 주석 편집기 / 크롭 / OCR(텍스트 추출) / 저장위치 동기화 / 설정 창 을 카드 그리드로
3. **Screenshots** — home / editor / settings 3장 쇼케이스
4. **Shortcuts** — 기본 단축키 표(캡처·도구·편집)
5. **Install** — 요구사항(macOS 14+), 설치 3단계: 다운로드 → `xattr -cr /Applications/SnapScreen.app` → 화면 기록 권한 설정
6. **Footer** — GitHub 저장소 링크, MIT 라이선스

FAQ 아코디언, shadcn/ui는 사용하지 않는다(mqtt-insight와 동일 방침).

## 에셋 / 디자인

- **스크린샷:** snapscreen `docs/screenshots/{home-window,annotation-editor,settings}.png` → 사이트 `public/screenshots/`로 복사
- **앱 아이콘:** `Resources/AppIcon.svg`(및 png 파생) → `public/`에 favicon/OG 이미지용으로 배치
- **accent 컬러:** 앱 아이콘의 violet 그라데이션 `#6a5cff → #a638ff`, 딥 퍼플 `#2a0a4a`를 다크 배경 계열로. `styles/tokens.css`에 CSS 변수로 정의
- **테마 정책:** Hero/CTA/Footer는 테마와 무관하게 다크 고정, 본문 섹션(Features/Screenshots/Shortcuts/Install)만 라이트/다크 전환

## 검증 / 테스트

- docs 파이프라인 제거로 vitest 대상이 사라지므로 `npm test`는 제거한다
- 검증 수단:
  - `npm run check` (`tsc --noEmit`) — i18n 딕셔너리 타입 강제로 en/ko 카피 누락을 컴파일 타임에 포착
  - `npm run build` — 정적 라우트 2개(`out/index.html`, `out/ko/index.html`) 생성 확인
- 빌드 후 스크린샷·아이콘 경로가 `out/`에 올바로 포함되는지 확인

## 저장소 / Git

- 대상 디렉토리: `snapscreen.advenoh.pe.kr` (현재 `main`에 빈 README만 존재)
- 글로벌 정책대로 `feature/` 브랜치에서 작업 후 PR (main 직접 커밋 금지)
- 커밋 author: `kenshin579@hotmail.com`
- `CLAUDE.md`·`README.md`를 snapscreen 랜딩용으로 새로 작성
