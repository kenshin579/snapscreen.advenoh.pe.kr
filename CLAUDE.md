# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

SnapScreen 데스크톱 앱(`../snapscreen/`) 홍보용 정적 랜딩 사이트. Next.js static export.

- **도메인:** https://snapscreen.advenoh.pe.kr
- **스펙:** `docs/superpowers/specs/2026-07-12-landing-site-design.md`
- **참고 구현:** `../mqtt-insight.advenoh.pe.kr/` — 같은 구조의 랜딩 (이 사이트의 원본 패턴)

## 빌드 / 개발

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # next build → out/
npm run check    # tsc --noEmit
```

`output: 'export'` + `trailingSlash: true` — 정적 파일 2개 라우트가 생성된다:
`out/index.html`(en 랜딩), `out/ko/index.html`(ko 랜딩).

## 라우트 / 다국어

- `/` → 영어 (기본). `<AutoLangRedirect />`가 한국어 OS면 `/ko/`로 자동 redirect
- 사용자가 EN/KO 토글로 명시 선택하면 `localStorage['ss-lang']`에 저장되어 자동 redirect 비활성
- 랜딩 카피: `lib/i18n/en.ts`가 Dict 타입 원본, `ko.ts`는 같은 모양 강제 (한쪽만 키 변경 시 빌드 에러)

## 섹션 구성

랜딩은 `components/landing.tsx`가 조립: Nav · Hero · Features · Screenshots · Shortcuts · Install · Footer. 매뉴얼(docs)은 범위에서 제외.

## 디자인

- `styles/tokens.css`(CSS 변수) + `styles/site.css`(컴포넌트 스타일, `ss-` prefix)
- accent: 앱 아이콘과 동일한 violet 그라데이션 `#6a5cff → #a638ff`
- Hero/Footer는 테마와 무관하게 다크, 본문 섹션만 라이트/다크 전환
- 스크린샷은 `public/screenshots/`에 두고 `../snapscreen/docs/screenshots/`에서 가져온다
- shadcn/ui 미사용

## Git

- 커밋 메시지: 영어, conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `style:`)
- 브랜치 정책: 글로벌 정책 따름 (main 직접 commit 금지, feature 브랜치 + PR)
