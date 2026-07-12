# SnapScreen 랜딩 사이트 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `snapscreen` macOS 앱을 소개하는 en/ko 2개 언어 정적 랜딩 사이트를, 형제 사이트 `mqtt-insight.advenoh.pe.kr`를 복사·개조해 만든다.

**Architecture:** Next.js App Router `output: 'export'` 정적 사이트. mqtt-insight를 통째로 복사한 뒤 docs(매뉴얼) 파이프라인을 제거하고, 랜딩 6섹션(Hero·Features·Screenshots·Shortcuts·Install·Footer) + Nav를 snapscreen 콘텐츠로 교체한다. accent는 앱 아이콘 violet 그라데이션(`#6a5cff → #a638ff`)으로 바꾸고 CSS 클래스/변수 prefix를 `mi-` → `ss-`로 일괄 변경한다.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind(유틸리티) + 커스텀 CSS 토큰, next-themes, Netlify 정적 배포.

**작업 위치:** `/Users/user/src/workspace_snapscreen/snapscreen.advenoh.pe.kr` (현재 브랜치 `feature/landing-site`, `main`에 빈 README + 이 spec/plan만 커밋됨). 참고 원본: `/Users/user/src/workspace_snapscreen/mqtt-insight.advenoh.pe.kr`. 앱 리포: `/Users/user/src/workspace_snapscreen/snapscreen`.

> **테스트 전략 주의:** docs 마크다운 파이프라인을 제거하므로 유닛 테스트 대상(vitest)이 사라진다. 이 사이트의 검증은 `npm run check`(tsc, i18n 딕셔너리 타입 강제 포함)와 `npm run build`(정적 라우트 2개 생성)로 한다. 각 코드 태스크의 "검증" 스텝은 tsc/build 실행이다.

---

## File Structure

**신규 생성**
- `components/screenshots.tsx` — 스크린샷 3장 쇼케이스 섹션
- `components/shortcuts.tsx` — 기본 단축키 표 섹션
- `public/screenshots/{home-window,annotation-editor,settings}.png` — 앱 리포에서 복사
- `public/favicon.svg` — snapscreen violet 파비콘
- `CLAUDE.md`, `README.md` — snapscreen 랜딩용

**전면 재작성**
- `lib/site-config.ts`, `lib/i18n/en.ts`, `lib/i18n/ko.ts`, `lib/icons.tsx`
- `components/landing.tsx`, `components/hero.tsx`, `components/features.tsx`, `components/install.tsx`, `components/nav.tsx`, `components/footer.tsx`

**부분 수정**
- `app/layout.tsx`, `app/page.tsx`, `app/ko/layout.tsx`, `app/sitemap.ts`
- `styles/tokens.css`(accent 색), `styles/site.css`(신규 섹션 CSS 추가 + prefix 일괄 변경)
- `package.json`(name, 의존성, scripts)

**삭제**
- `content/`, `lib/docs.ts`, `lib/docs.test.ts`, `vitest.config.ts`
- `app/docs/`, `app/ko/docs/`, `components/docs/`
- `components/faq.tsx`, `components/final-cta.tsx`, `components/app-mock.tsx`
- mqtt-insight 스크린샷(`public/screenshots/*` 중 snapscreen 것 외 전부), `public/og.png`

---

## Task 1: 참고 사이트 복사

기존 리포의 `.git`, `README.md`, `docs/`(우리 spec/plan 보존)는 건드리지 않고 mqtt-insight의 소스·설정·에셋만 복사한다.

**Files:** 리포 루트에 다수 생성

- [ ] **Step 1: rsync로 복사 (docs/CLAUDE.md/README/git/빌드산출물 제외)**

```bash
cd /Users/user/src/workspace_snapscreen/snapscreen.advenoh.pe.kr
rsync -a \
  --exclude '.git' --exclude 'node_modules' --exclude 'out' --exclude '.next' \
  --exclude 'docs' --exclude 'CLAUDE.md' --exclude 'README.md' \
  --exclude '.env' --exclude '*.tsbuildinfo' \
  ../mqtt-insight.advenoh.pe.kr/ ./
```

- [ ] **Step 2: 복사 결과 확인**

```bash
ls app components lib styles public package.json next.config.js netlify.toml
```
Expected: 위 경로들이 모두 존재. `docs/superpowers/`에는 우리 spec/plan만 있고 mqtt-insight 것은 없어야 한다.

- [ ] **Step 3: 커밋**

```bash
git add -A
git commit -m "chore: scaffold landing site from mqtt-insight reference"
```

---

## Task 2: docs(매뉴얼) 파이프라인 제거

랜딩-only 이므로 docs 라우트·콘텐츠·마크다운 파이프라인·vitest를 모두 제거한다.

**Files:**
- Delete: `content/`, `lib/docs.ts`, `lib/docs.test.ts`, `vitest.config.ts`, `app/docs/`, `app/ko/docs/`, `components/docs/`
- Modify: `package.json`

- [ ] **Step 1: 파일/디렉토리 삭제**

```bash
cd /Users/user/src/workspace_snapscreen/snapscreen.advenoh.pe.kr
rm -rf content lib/docs.ts lib/docs.test.ts vitest.config.ts app/docs app/ko/docs components/docs
```

- [ ] **Step 2: `package.json`을 아래 내용으로 교체** (docs 의존성·test 스크립트 제거)

```json
{
  "name": "snapscreen-landing",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "npx serve@latest out -l 3000",
    "check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "^16.0.7",
    "next-themes": "^0.4.6",
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.16.11",
    "@types/react": "^18.3.26",
    "@types/react-dom": "^18.3.7",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.6.3"
  }
}
```

- [ ] **Step 3: lockfile 재생성 + 설치**

```bash
rm -f package-lock.json
npm install
```
Expected: 설치 성공, `gray-matter`/`remark*`/`rehype*`/`unified`/`vitest` 미설치.

- [ ] **Step 4: 커밋**

```bash
git add -A
git commit -m "chore: remove docs pipeline and manual routes"
```

---

## Task 3: 사이트 설정 재작성 (`lib/site-config.ts`, `.env.example`)

**Files:**
- Modify: `lib/site-config.ts`, `.env.example`

- [ ] **Step 1: `lib/site-config.ts`를 아래로 교체**

```ts
export const siteConfig = {
  name: 'SnapScreen',
  description: 'Free, open-source screenshot capture & annotation tool for macOS.',
  url: 'https://snapscreen.advenoh.pe.kr',
  github: 'https://github.com/kenshin579/snapscreen',
  releases: 'https://github.com/kenshin579/snapscreen/releases',
  issues: 'https://github.com/kenshin579/snapscreen/issues',
  license: 'https://github.com/kenshin579/snapscreen/blob/main/LICENSE',
  gaId: process.env.NEXT_PUBLIC_GA_ID || '',
  ogImage: '/screenshots/home-window.png',
} as const;
```

- [ ] **Step 2: `.env.example` 유지 확인** (내용 그대로 사용 가능 — 변경 불필요)

```
# Google Analytics 속성 ID (배포 시 Netlify UI 환경변수로 주입)
NEXT_PUBLIC_GA_ID=
```

- [ ] **Step 3: 커밋**

```bash
git add lib/site-config.ts
git commit -m "chore: point site config at SnapScreen"
```

---

## Task 4: i18n 딕셔너리 재작성 (`lib/i18n/en.ts`, `ko.ts`)

`en.ts`가 `Dict` 타입 원본이고 `ko.ts`는 같은 모양을 강제받는다. 두 파일의 구조가 정확히 일치해야 `tsc`를 통과한다.

**Files:**
- Modify: `lib/i18n/en.ts`, `lib/i18n/ko.ts`
- (참고) `lib/i18n/types.ts`는 `export type { Dict } from './en';` 그대로 유지 — 수정 불필요

- [ ] **Step 1: `lib/i18n/en.ts`를 아래로 교체**

```ts
export type FeatureIcon = 'capture' | 'annotate' | 'crop' | 'ocr' | 'sync' | 'settings';

type FeatureItem = { icon: FeatureIcon; title: string; desc: string };

const featureItemsEn: FeatureItem[] = [
  {
    icon: 'capture',
    title: 'Flexible capture',
    desc: 'Region (⌘⇧1), window (⌘⇧2) and full-screen (⌘⇧0) capture with global shortcuts.',
  },
  {
    icon: 'annotate',
    title: 'Annotation editor',
    desc: 'Arrow, rectangle, ellipse, text, blur, mosaic, number badge and freehand pen — with an eraser and undo/redo.',
  },
  {
    icon: 'crop',
    title: 'Crop',
    desc: 'Drag to crop the image; the window resizes to the new aspect ratio.',
  },
  {
    icon: 'ocr',
    title: 'Text extraction (OCR)',
    desc: 'Recognize text in the image and copy it straight to the clipboard.',
  },
  {
    icon: 'sync',
    title: 'Save-location sync',
    desc: 'Automatically follows the macOS system screenshot save location.',
  },
  {
    icon: 'settings',
    title: 'Customizable',
    desc: 'Change capture shortcuts, save folder and filename prefix in Settings.',
  },
];

const shotsEn = [
  {
    alt: 'SnapScreen Home window with capture buttons and a recent captures gallery',
    caption: 'Home window — capture buttons and the recent captures gallery.',
  },
  {
    alt: 'SnapScreen annotation editor with the tool rail and inspector panel',
    caption: 'Annotation editor — tool rail, canvas, and the color / line-width inspector.',
  },
  {
    alt: 'SnapScreen settings window showing the shortcuts pane',
    caption: 'Settings — customize shortcuts, save folder and history.',
  },
];

const shortcutGroupsEn = [
  {
    name: 'Capture',
    items: [
      { action: 'Region capture', keys: '⌘⇧1' },
      { action: 'Window capture', keys: '⌘⇧2' },
      { action: 'Full-screen capture', keys: '⌘⇧0' },
    ],
  },
  {
    name: 'Tools',
    items: [
      { action: 'Arrow', keys: 'A' },
      { action: 'Rectangle', keys: 'R' },
      { action: 'Ellipse', keys: 'O' },
      { action: 'Text', keys: 'T' },
      { action: 'Blur', keys: 'G' },
      { action: 'Mosaic', keys: 'B' },
      { action: 'Number badge', keys: 'N' },
      { action: 'Pen', keys: 'P' },
      { action: 'Eraser', keys: 'X' },
      { action: 'Crop', keys: 'C' },
      { action: 'Extract text', keys: 'E' },
    ],
  },
  {
    name: 'Edit',
    items: [
      { action: 'Undo', keys: '⌘Z' },
      { action: 'Redo', keys: '⇧⌘Z' },
      { action: 'Copy to clipboard', keys: '⌘C' },
      { action: 'Save to file', keys: '⌘S' },
    ],
  },
];

export const en = {
  nav: { features: 'Features', screenshots: 'Screenshots', shortcuts: 'Shortcuts', install: 'Install' },
  hero: {
    badge: 'Open source · macOS',
    title1: 'Capture, annotate,',
    title2: 'and share in seconds',
    lead: 'SnapScreen is a free, open-source screenshot capture & annotation tool for macOS — region, window and full-screen capture with a full annotation editor, crop, and OCR.',
    download: 'Download',
    github: 'GitHub',
    pills: ['Region / window / full-screen', 'Annotation editor', 'Crop', 'OCR', 'Save-location sync', 'Dark theme'],
    shotAlt: 'SnapScreen Home window with capture buttons and a recent captures gallery',
  },
  features: {
    eyebrow: 'Features',
    title: 'Everything you need to capture and annotate',
    lead: 'Capture anything on screen, mark it up, and get it to the clipboard in seconds.',
    items: featureItemsEn,
  },
  screenshots: {
    eyebrow: 'Screenshots',
    title: 'A closer look',
    lead: 'Every screenshot below was captured with SnapScreen itself.',
    shots: shotsEn,
  },
  shortcuts: {
    eyebrow: 'Shortcuts',
    title: 'Keyboard shortcuts',
    lead: 'Capture shortcuts can be changed in the Settings window.',
    colAction: 'Action',
    colKey: 'Shortcut',
    groups: shortcutGroupsEn,
  },
  install: {
    eyebrow: 'Install',
    title: 'Get started in a minute',
    lead: 'Requires macOS 14 (Sonoma) or later.',
    step1Title: '1. Download',
    step1Body: 'Download the latest zip from GitHub Releases, unzip it, and move SnapScreen.app into your Applications folder.',
    step2Title: '2. Remove quarantine',
    step2Body: 'This is an unsigned build, so remove the quarantine attribute before the first launch:',
    step2Cmd: 'xattr -cr /Applications/SnapScreen.app',
    step3Title: '3. Grant Screen Recording permission',
    step3Body: 'Screen Recording permission is required the first time you capture:',
    step3Steps: [
      'Open System Settings > Privacy & Security > Screen & System Audio Recording.',
      'Turn on SnapScreen in the list.',
      'Restart SnapScreen.',
    ],
    button: 'Download from GitHub Releases',
  },
  footer: { github: 'GitHub', issues: 'Issues', license: 'MIT License' },
};

export type Dict = typeof en;
```

- [ ] **Step 2: `lib/i18n/ko.ts`를 아래로 교체** (en과 동일 구조, 한국어 카피)

```ts
import type { Dict } from './en';

export const ko: Dict = {
  nav: { features: '기능', screenshots: '스크린샷', shortcuts: '단축키', install: '설치' },
  hero: {
    badge: '오픈소스 · macOS',
    title1: '캡처하고, 주석 달고,',
    title2: '몇 초 만에 공유',
    lead: 'SnapScreen은 macOS용 무료 오픈소스 스크린샷 캡처·주석 도구입니다 — 영역·윈도우·전체 화면 캡처와 함께 강력한 주석 편집기, 크롭, OCR까지.',
    download: '다운로드',
    github: 'GitHub',
    pills: ['영역/윈도우/전체 캡처', '주석 편집기', '크롭', 'OCR', '저장 위치 동기화', '다크 테마'],
    shotAlt: '캡처 버튼과 최근 캡처 갤러리가 있는 SnapScreen 홈 창',
  },
  features: {
    eyebrow: '기능',
    title: '캡처와 주석에 필요한 모든 것',
    lead: '화면의 무엇이든 캡처하고, 표시하고, 몇 초 만에 클립보드로 보내세요.',
    items: [
      {
        icon: 'capture',
        title: '유연한 캡처',
        desc: '영역(⌘⇧1)·윈도우(⌘⇧2)·전체 화면(⌘⇧0)을 전역 단축키로 캡처해요.',
      },
      {
        icon: 'annotate',
        title: '주석 편집기',
        desc: '화살표·사각형·타원·텍스트·블러·모자이크·번호 배지·펜에 지우개와 undo/redo까지.',
      },
      {
        icon: 'crop',
        title: '크롭',
        desc: '드래그로 이미지를 잘라내면 창이 새 비율에 맞게 조정돼요.',
      },
      {
        icon: 'ocr',
        title: '텍스트 추출(OCR)',
        desc: '이미지 속 텍스트를 인식해 곧바로 클립보드에 복사해요.',
      },
      {
        icon: 'sync',
        title: '저장 위치 동기화',
        desc: 'macOS 시스템 스크린샷 저장 위치를 자동으로 따라가요.',
      },
      {
        icon: 'settings',
        title: '맞춤 설정',
        desc: '캡처 단축키, 저장 폴더, 파일명 접두사를 설정에서 바꿀 수 있어요.',
      },
    ],
  },
  screenshots: {
    eyebrow: '스크린샷',
    title: '자세히 보기',
    lead: '아래 스크린샷은 모두 SnapScreen으로 직접 캡처했어요.',
    shots: [
      {
        alt: '캡처 버튼과 최근 캡처 갤러리가 있는 SnapScreen 홈 창',
        caption: '홈 창 — 캡처 버튼과 최근 캡처 갤러리.',
      },
      {
        alt: '도구 레일과 인스펙터 패널이 있는 SnapScreen 주석 편집기',
        caption: '주석 편집기 — 도구 레일, 캔버스, 색상/선 굵기 인스펙터.',
      },
      {
        alt: '단축키 창을 보여주는 SnapScreen 설정 화면',
        caption: '설정 — 단축키, 저장 폴더, 히스토리를 맞춤 설정.',
      },
    ],
  },
  shortcuts: {
    eyebrow: '단축키',
    title: '키보드 단축키',
    lead: '캡처 단축키는 설정 창에서 바꿀 수 있어요.',
    colAction: '동작',
    colKey: '단축키',
    groups: [
      {
        name: '캡처',
        items: [
          { action: '영역 캡처', keys: '⌘⇧1' },
          { action: '윈도우 캡처', keys: '⌘⇧2' },
          { action: '전체 화면 캡처', keys: '⌘⇧0' },
        ],
      },
      {
        name: '도구',
        items: [
          { action: '화살표', keys: 'A' },
          { action: '사각형', keys: 'R' },
          { action: '타원', keys: 'O' },
          { action: '텍스트', keys: 'T' },
          { action: '블러', keys: 'G' },
          { action: '모자이크', keys: 'B' },
          { action: '번호 배지', keys: 'N' },
          { action: '펜', keys: 'P' },
          { action: '지우개', keys: 'X' },
          { action: '크롭', keys: 'C' },
          { action: '텍스트 추출', keys: 'E' },
        ],
      },
      {
        name: '편집',
        items: [
          { action: '실행 취소', keys: '⌘Z' },
          { action: '다시 실행', keys: '⇧⌘Z' },
          { action: '클립보드에 복사', keys: '⌘C' },
          { action: '파일로 저장', keys: '⌘S' },
        ],
      },
    ],
  },
  install: {
    eyebrow: '설치',
    title: '1분이면 시작할 수 있어요',
    lead: 'macOS 14 (Sonoma) 이상이 필요해요.',
    step1Title: '1. 다운로드',
    step1Body: 'GitHub Releases에서 최신 zip을 받아 압축을 풀고, SnapScreen.app을 Applications 폴더로 옮기세요.',
    step2Title: '2. 격리 속성 제거',
    step2Body: '서명되지 않은 빌드라, 첫 실행 전에 격리 속성을 제거해야 해요:',
    step2Cmd: 'xattr -cr /Applications/SnapScreen.app',
    step3Title: '3. 화면 기록 권한 허용',
    step3Body: '첫 캡처 시 화면 기록 권한이 필요해요:',
    step3Steps: [
      '시스템 설정 > 개인정보 보호 및 보안 > 화면 및 시스템 오디오 기록을 여세요.',
      '목록에서 SnapScreen을 켜세요.',
      'SnapScreen을 다시 시작하세요.',
    ],
    button: 'GitHub Releases에서 다운로드',
  },
  footer: { github: 'GitHub', issues: '이슈', license: 'MIT 라이선스' },
};
```

- [ ] **Step 3: 타입 검증**

Run: `npm run check`
Expected: 에러 있음 — 아직 컴포넌트들이 옛 키(`t.hero.mockTitle`, `t.features.more`, `t.faq`, `t.cta`, `t.footer.docs`, `t.nav.docs`, `item.slug`)를 참조. 정상. Task 6~7에서 해소된다. **여기서는 en/ko 두 딕셔너리 자체의 구문 오류만 없으면 통과.** en/ko 구조 불일치가 있으면 `ko.ts`에서 타입 에러가 나므로 그것만 먼저 해결한다.

- [ ] **Step 4: 커밋**

```bash
git add lib/i18n/en.ts lib/i18n/ko.ts
git commit -m "feat: rewrite i18n dictionaries for SnapScreen"
```

---

## Task 5: 아이콘 재작성 (`lib/icons.tsx`)

feature 아이콘 6종을 snapscreen용으로 교체하고, 로고 그라데이션을 violet으로 바꾼다. UI 아이콘(github/sun/moon/chev/download/arrow/logo)은 유지.

**Files:**
- Modify: `lib/icons.tsx`

- [ ] **Step 1: `lib/icons.tsx`를 아래로 교체**

```tsx
type IconName =
  | 'logo'
  | 'github'
  | 'sun'
  | 'moon'
  | 'chev'
  | 'download'
  | 'arrow'
  | 'capture'
  | 'annotate'
  | 'crop'
  | 'ocr'
  | 'sync'
  | 'settings';

const paths: Record<IconName, React.ReactNode> = {
  logo: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#mi-logo-grad)" stroke="none" />
      <path d="M7 9V7.5A1.5 1.5 0 0 1 8.5 6H10M14 6h1.5A1.5 1.5 0 0 1 17 7.5V9M17 15v1.5a1.5 1.5 0 0 1-1.5 1.5H14M10 18H8.5A1.5 1.5 0 0 1 7 16.5V15" stroke="#fff" strokeWidth="1.6" fill="none" />
    </>
  ),
  github: (
    <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z" fill="currentColor" stroke="none" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  chev: <path d="m6 9 6 6 6-6" />,
  download: <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16" />,
  arrow: <path d="M5 12h14m0 0-6-6m6 6-6 6" />,
  capture: (
    <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M9 12h6M12 9v6" />
  ),
  annotate: <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />,
  crop: <path d="M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14" />,
  ocr: <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 8h8M8 12h6M8 16h4" />,
  sync: <path d="M21 3v6h-6M3 21v-6h6M3.5 9a9 9 0 0 1 14.9-3.4L21 9M20.5 15a9 9 0 0 1-14.9 3.4L3 15" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </>
  ),
};

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === 'logo' && (
        <defs>
          <linearGradient id="mi-logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6a5cff" />
            <stop offset="1" stopColor="#a638ff" />
          </linearGradient>
        </defs>
      )}
      {paths[name]}
    </svg>
  );
}
```

> `mi-logo-grad` id는 Task 9의 prefix 일괄 변경에서 `ss-logo-grad`로 바뀐다 (참조도 같은 파일 내라 함께 변경됨).

- [ ] **Step 2: 커밋**

```bash
git add lib/icons.tsx
git commit -m "feat: replace feature icons and recolor logo for SnapScreen"
```

---

## Task 6: 불필요 컴포넌트 삭제 + Landing 재구성

**Files:**
- Delete: `components/faq.tsx`, `components/final-cta.tsx`, `components/app-mock.tsx`
- Modify: `components/landing.tsx`

- [ ] **Step 1: 삭제**

```bash
cd /Users/user/src/workspace_snapscreen/snapscreen.advenoh.pe.kr
rm -f components/faq.tsx components/final-cta.tsx components/app-mock.tsx
```

- [ ] **Step 2: `components/landing.tsx`를 아래로 교체**

```tsx
import { Nav } from './nav';
import { Hero } from './hero';
import { Features } from './features';
import { Screenshots } from './screenshots';
import { Shortcuts } from './shortcuts';
import { Install } from './install';
import { Footer } from './footer';
import type { Dict } from '@/lib/i18n/types';

export function Landing({ t, lang }: { t: Dict; lang: 'en' | 'ko' }) {
  return (
    <>
      <Nav t={t} lang={lang} />
      <main>
        <Hero t={t} lang={lang} />
        <Features t={t} />
        <Screenshots t={t} />
        <Shortcuts t={t} />
        <Install t={t} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}
```

- [ ] **Step 3: 커밋**

```bash
git add -A
git commit -m "refactor: drop FAQ/CTA/mock and recompose Landing"
```

---

## Task 7: 섹션 컴포넌트 재작성/신규

### Task 7a: `components/nav.tsx` (docs 링크 제거, 앵커 갱신)

```tsx
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { LangToggle } from './lang-toggle';
import { Icon } from '@/lib/icons';
import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Nav({ t, lang }: { t: Dict; lang: 'en' | 'ko' }) {
  const home = lang === 'ko' ? '/ko/' : '/';
  return (
    <header className="mi-nav">
      <div className="mi-container mi-nav-inner">
        <Link href={home} className="mi-logo">
          <Icon name="logo" size={20} />
          SnapScreen
        </Link>
        <nav className="mi-nav-links">
          <a href={`${home}#features`}>{t.nav.features}</a>
          <a href={`${home}#screenshots`}>{t.nav.screenshots}</a>
          <a href={`${home}#shortcuts`}>{t.nav.shortcuts}</a>
          <a href={`${home}#install`}>{t.nav.install}</a>
        </nav>
        <div className="mi-nav-actions">
          <a
            className="mi-icon-btn"
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" size={16} />
          </a>
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
```

- [ ] Write `components/nav.tsx` (위 내용)

### Task 7b: `components/hero.tsx` (AppMock 제거, 실제 스크린샷)

```tsx
import { Icon } from '@/lib/icons';
import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Hero({ t }: { t: Dict; lang: 'en' | 'ko' }) {
  return (
    <section className="mi-hero">
      <div className="mi-container">
        <div className="mi-hero-badge">{t.hero.badge}</div>
        <h1>
          {t.hero.title1}
          <br />
          <span className="mi-grad-text">{t.hero.title2}</span>
        </h1>
        <p className="mi-hero-lead">{t.hero.lead}</p>
        <div className="mi-hero-actions">
          <a className="mi-btn primary" href={siteConfig.releases} target="_blank" rel="noreferrer">
            <Icon name="download" size={16} />
            {t.hero.download}
          </a>
          <a className="mi-btn ghost" href={siteConfig.github} target="_blank" rel="noreferrer">
            <Icon name="github" size={16} />
            {t.hero.github}
          </a>
        </div>
        <div className="mi-pills">
          {t.hero.pills.map((p) => (
            <span key={p} className="mi-pill">
              {p}
            </span>
          ))}
        </div>
        <div className="mi-hero-shot">
          <img src="/screenshots/home-window.png" alt={t.hero.shotAlt} width={1200} height={800} />
        </div>
      </div>
    </section>
  );
}
```

> `lang` prop은 시그니처에 남겨 Landing 호출부(`<Hero t={t} lang={lang} />`)와 일치시키되 본문에서는 사용하지 않는다.

- [ ] Write `components/hero.tsx` (위 내용)

### Task 7c: `components/features.tsx` (docs 링크 제거, 정적 카드)

```tsx
import { Icon } from '@/lib/icons';
import type { Dict } from '@/lib/i18n/types';

export function Features({ t }: { t: Dict }) {
  return (
    <section className="mi-section alt" id="features">
      <div className="mi-container">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.features.eyebrow}</div>
          <h2 className="mi-h2">{t.features.title}</h2>
          <p className="mi-lead">{t.features.lead}</p>
        </div>
        <div className="mi-grid">
          {t.features.items.map((item) => (
            <div key={item.title} className="mi-card">
              <span className="mi-card-icon">
                <Icon name={item.icon} size={18} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] Write `components/features.tsx` (위 내용)

### Task 7d: `components/screenshots.tsx` (신규)

```tsx
import type { Dict } from '@/lib/i18n/types';

const SRCS = [
  '/screenshots/home-window.png',
  '/screenshots/annotation-editor.png',
  '/screenshots/settings.png',
];

export function Screenshots({ t }: { t: Dict }) {
  return (
    <section className="mi-section" id="screenshots">
      <div className="mi-container">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.screenshots.eyebrow}</div>
          <h2 className="mi-h2">{t.screenshots.title}</h2>
          <p className="mi-lead">{t.screenshots.lead}</p>
        </div>
        <div className="mi-shots">
          {t.screenshots.shots.map((shot, i) => (
            <figure key={SRCS[i]} className="mi-shot">
              <img src={SRCS[i]} alt={shot.alt} width={1200} height={800} />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] Write `components/screenshots.tsx` (위 내용)

### Task 7e: `components/shortcuts.tsx` (신규)

```tsx
import type { Dict } from '@/lib/i18n/types';

export function Shortcuts({ t }: { t: Dict }) {
  return (
    <section className="mi-section alt" id="shortcuts">
      <div className="mi-container narrow">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.shortcuts.eyebrow}</div>
          <h2 className="mi-h2">{t.shortcuts.title}</h2>
          <p className="mi-lead">{t.shortcuts.lead}</p>
        </div>
        <div className="mi-keys-groups">
          {t.shortcuts.groups.map((group) => (
            <div key={group.name} className="mi-keys-group">
              <h3>{group.name}</h3>
              <table className="mi-keys">
                <thead>
                  <tr>
                    <th>{t.shortcuts.colAction}</th>
                    <th>{t.shortcuts.colKey}</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={item.action}>
                      <td>{item.action}</td>
                      <td>
                        <kbd>{item.keys}</kbd>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] Write `components/shortcuts.tsx` (위 내용)

### Task 7f: `components/install.tsx` (macOS 3단계)

```tsx
import { Icon } from '@/lib/icons';
import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Install({ t }: { t: Dict }) {
  return (
    <section className="mi-section" id="install">
      <div className="mi-container narrow">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.install.eyebrow}</div>
          <h2 className="mi-h2">{t.install.title}</h2>
          <p className="mi-lead">{t.install.lead}</p>
        </div>
        <div className="mi-install-steps">
          <div className="mi-install-card">
            <h3>{t.install.step1Title}</h3>
            <p>{t.install.step1Body}</p>
          </div>
          <div className="mi-install-card">
            <h3>{t.install.step2Title}</h3>
            <p>{t.install.step2Body}</p>
            <code className="mi-code">{t.install.step2Cmd}</code>
          </div>
          <div className="mi-install-card">
            <h3>{t.install.step3Title}</h3>
            <p>{t.install.step3Body}</p>
            <ol className="mi-install-list">
              {t.install.step3Steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mi-install-cta">
          <a className="mi-btn primary" href={siteConfig.releases} target="_blank" rel="noreferrer">
            <Icon name="download" size={16} />
            {t.install.button}
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] Write `components/install.tsx` (위 내용)

### Task 7g: `components/footer.tsx` (docs 링크 제거)

```tsx
import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Footer({ t }: { t: Dict; lang: 'en' | 'ko' }) {
  return (
    <footer className="mi-footer">
      <div className="mi-container mi-footer-inner">
        <span>© {new Date().getFullYear()} advenoh · SnapScreen</span>
        <nav className="mi-footer-links">
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            {t.footer.github}
          </a>
          <a href={siteConfig.issues} target="_blank" rel="noreferrer">
            {t.footer.issues}
          </a>
          <a href={siteConfig.license} target="_blank" rel="noreferrer">
            {t.footer.license}
          </a>
        </nav>
      </div>
    </footer>
  );
}
```

> `lang` prop은 Landing 호출부(`<Footer t={t} lang={lang} />`)와 시그니처를 맞추기 위해 남겨두되 본문에서는 사용하지 않는다.

- [ ] Write `components/footer.tsx` (위 내용)

### Task 7h: 타입 검증 + 커밋

- [ ] Run: `npm run check`
  Expected: **PASS** (모든 컴포넌트가 새 딕셔너리 키와 일치). 실패 시 참조한 키를 en/ko 딕셔너리와 대조해 수정.
- [ ] Commit:
```bash
git add components/
git commit -m "feat: build SnapScreen landing sections"
```

---

## Task 8: 에셋 교체 (스크린샷·favicon·og)

**Files:**
- Create: `public/screenshots/{home-window,annotation-editor,settings}.png`, `public/favicon.svg`
- Delete: 기존 mqtt-insight 스크린샷 전부, `public/og.png`

- [ ] **Step 1: mqtt-insight 스크린샷·og 삭제 후 snapscreen 스크린샷 복사**

```bash
cd /Users/user/src/workspace_snapscreen/snapscreen.advenoh.pe.kr
rm -f public/screenshots/*.png public/og.png
cp ../snapscreen/docs/screenshots/home-window.png public/screenshots/
cp ../snapscreen/docs/screenshots/annotation-editor.png public/screenshots/
cp ../snapscreen/docs/screenshots/settings.png public/screenshots/
ls public/screenshots
```
Expected: 정확히 3개 파일(home-window, annotation-editor, settings).

- [ ] **Step 2: `public/favicon.svg`를 아래로 교체** (violet 그라데이션 + 캡처 프레임 모티프)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6a5cff"/>
      <stop offset="1" stop-color="#a638ff"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#g)"/>
  <path d="M18 24v-4a2 2 0 0 1 2-2h4M40 18h4a2 2 0 0 1 2 2v4M46 40v4a2 2 0 0 1-2 2h-4M24 46h-4a2 2 0 0 1-2-2v-4M26 32h12M32 26v12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

- [ ] **Step 3: 인코딩 확인 + 커밋**

```bash
file -I public/favicon.svg
git add -A
git commit -m "chore: swap in SnapScreen screenshots and favicon"
```

---

## Task 9: 재색상 + prefix 일괄 변경 (`styles/`, 전체 `mi-` → `ss-`)

먼저 신규 섹션용 CSS를 추가하고 accent 색을 바꾼 뒤, 전체 소스에서 `mi-` prefix를 `ss-`로 일괄 변경한다.

**Files:**
- Modify: `styles/tokens.css`, `styles/site.css`, 그리고 `app/`·`components/`·`lib/` 전반(prefix)

- [ ] **Step 1: `styles/tokens.css`의 brand 블록 색상 교체**

아래 3줄을

```css
  --mi-accent: #4f8cff;
  --mi-accent-2: #9f6bff;
  --mi-grad: linear-gradient(90deg, #4f8cff, #9f6bff);
```

다음으로 바꾼다 (같은 파일 내 `--mi-hero-bg` 등 다크 배경 변수는 그대로 두어도 무방):

```css
  --mi-accent: #6a5cff;
  --mi-accent-2: #a638ff;
  --mi-grad: linear-gradient(90deg, #6a5cff, #a638ff);
```

- [ ] **Step 2: 신규 섹션 CSS를 `styles/site.css` 맨 끝에 추가** (Hero 스크린샷, Screenshots, Shortcuts)

```css
/* ── SnapScreen landing additions ────────────────────────── */
.mi-hero-shot {
  margin-top: 48px;
  border-radius: var(--mi-radius-lg);
  overflow: hidden;
  border: 1px solid var(--mi-hero-border);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);
}
.mi-hero-shot img {
  display: block;
  width: 100%;
  height: auto;
}

.mi-shots {
  display: grid;
  gap: 40px;
}
.mi-shot {
  margin: 0;
  border-radius: var(--mi-radius-lg);
  border: 1px solid var(--mi-border);
  background: var(--mi-card);
  box-shadow: var(--mi-shadow);
  overflow: hidden;
}
.mi-shot img {
  display: block;
  width: 100%;
  height: auto;
  border-bottom: 1px solid var(--mi-border);
}
.mi-shot figcaption {
  padding: 16px 20px;
  color: var(--mi-text-dim);
  font-size: 0.95rem;
}

.mi-keys-groups {
  display: grid;
  gap: 28px;
}
.mi-keys-group h3 {
  margin: 0 0 12px;
  font-size: 1.05rem;
}
.mi-keys {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid var(--mi-border);
  border-radius: var(--mi-radius);
  overflow: hidden;
}
.mi-keys th,
.mi-keys td {
  text-align: left;
  padding: 10px 16px;
  border-bottom: 1px solid var(--mi-border);
  font-size: 0.95rem;
}
.mi-keys th {
  background: var(--mi-bg-alt);
  color: var(--mi-text-dim);
  font-weight: 600;
}
.mi-keys tr:last-child td {
  border-bottom: none;
}
.mi-keys td:last-child {
  width: 1%;
  white-space: nowrap;
}
.mi-keys kbd {
  font-family: var(--mi-font-mono);
  font-size: 0.85rem;
  background: var(--mi-code-bg);
  border: 1px solid var(--mi-border);
  border-radius: 6px;
  padding: 2px 8px;
}

.mi-install-steps {
  display: grid;
  gap: 20px;
}
.mi-install-list {
  margin: 12px 0 0;
  padding-left: 20px;
  color: var(--mi-text-dim);
  line-height: 1.7;
}
```

- [ ] **Step 3: 전체 소스에서 `mi-` → `ss-` 일괄 변경**

```bash
cd /Users/user/src/workspace_snapscreen/snapscreen.advenoh.pe.kr
grep -rl 'mi-' app components lib styles | xargs sed -i '' 's/mi-/ss-/g'
```

- [ ] **Step 4: 잔여 `mi-` 확인 (0이어야 함)**

Run: `grep -rn 'mi-' app components lib styles || echo "clean"`
Expected: `clean` (남은 `mi-` 없음). `localStorage`의 `mi-lang`도 `ss-lang`으로 바뀌었는지 `lib`/`components`에서 확인.

- [ ] **Step 5: 타입 검증**

Run: `npm run check`
Expected: PASS.

- [ ] **Step 6: 커밋**

```bash
git add -A
git commit -m "style: recolor accent to violet and rename css prefix to ss-"
```

---

## Task 10: 메타데이터 / SEO 업데이트

**Files:**
- Modify: `app/layout.tsx`, `app/page.tsx`, `app/ko/layout.tsx`, `app/sitemap.ts`

- [ ] **Step 1: `app/layout.tsx` 수정**

`titleEn` 상수를 교체:
```ts
const titleEn = `${siteConfig.name} — Screenshot capture & annotation for macOS`;
```

`<html lang="en" className={pretendard.variable} ...>` — pretendard 변수 클래스명은 `--font-pretendard`라 prefix 변경 영향 없음(그대로 유지).

`jsonLdSoftware`의 `operatingSystem`을 macOS 전용으로:
```ts
  operatingSystem: 'macOS',
```
(같은 객체의 `applicationCategory`는 `'UtilitiesApplication'`으로 변경 권장:)
```ts
  applicationCategory: 'UtilitiesApplication',
```

- [ ] **Step 2: `app/page.tsx`의 `title` 상수 교체**

```ts
const title = `${siteConfig.name} — Screenshot capture & annotation for macOS`;
```

- [ ] **Step 3: `app/ko/layout.tsx`의 `titleKo` 상수 교체**

```ts
const titleKo = `${siteConfig.name} — macOS용 스크린샷 캡처·주석 도구`;
```

- [ ] **Step 4: `app/sitemap.ts`에서 docs 라우트 제거**

`docsAlternates` 상수와 배열의 `/docs/`·`/ko/docs/` 항목 2개를 삭제해, 반환 배열이 `/` 와 `/ko/` 두 항목만 남도록 한다. `landingAlternates`는 유지. 결과:

```ts
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const landingAlternates = {
    languages: {
      en: `${siteConfig.url}/`,
      ko: `${siteConfig.url}/ko/`,
    },
  };
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1.0,
      alternates: landingAlternates,
    },
    {
      url: `${siteConfig.url}/ko/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: landingAlternates,
    },
  ];
}
```

- [ ] **Step 5: 검증 + 커밋**

Run: `npm run check`
Expected: PASS.
```bash
git add app/
git commit -m "chore: update metadata, JSON-LD and sitemap for SnapScreen"
```

---

## Task 11: `CLAUDE.md` + `README.md` 작성

**Files:**
- Create: `CLAUDE.md`, `README.md`

- [ ] **Step 1: `CLAUDE.md` 작성**

````markdown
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
````

- [ ] **Step 2: `README.md` 작성**

````markdown
# snapscreen.advenoh.pe.kr

Landing site for [SnapScreen](https://github.com/kenshin579/snapscreen) — a free, open-source screenshot capture & annotation tool for macOS.

**Live site:** https://snapscreen.advenoh.pe.kr

## Stack

- [Next.js](https://nextjs.org/) (App Router) with `output: 'export'` — fully static site
- TypeScript, Tailwind CSS (utilities only) + custom design tokens (`styles/`)
- [next-themes](https://github.com/pacocoursey/next-themes) for dark/light mode
- Deployed on [Netlify](https://www.netlify.com/)

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # next build → out/
npm run check    # tsc --noEmit
```

## Routes & i18n

| Route | Content |
|---|---|
| `/` | Landing page (English, default) |
| `/ko/` | Landing page (Korean) |

- Visitors with a Korean OS locale are redirected to `/ko/` once; an explicit EN/KO toggle choice is remembered in `localStorage`.
- Landing UI copy lives in typed dictionaries (`lib/i18n/en.ts` is the source of truth; `lib/i18n/ko.ts` must match its shape — a mismatch is a compile error).

## Deployment

Netlify builds `main` with `npm run build` and publishes `out/` (see `netlify.toml`). Google Analytics is enabled by setting the `NEXT_PUBLIC_GA_ID` environment variable in the Netlify UI.

## Related

- App repository: [kenshin579/snapscreen](https://github.com/kenshin579/snapscreen)
- Design spec & implementation plan: `docs/superpowers/`

## License

[MIT](https://github.com/kenshin579/snapscreen/blob/main/LICENSE) — same as the SnapScreen app.
````

- [ ] **Step 3: 인코딩 확인 + 커밋**

```bash
file -I CLAUDE.md README.md
git add CLAUDE.md README.md
git commit -m "docs: add CLAUDE.md and README for the landing site"
```

---

## Task 12: 최종 검증 (build + 정적 산출물 확인)

**Files:** 없음(검증 전용)

- [ ] **Step 1: 타입 체크**

Run: `npm run check`
Expected: 무출력(에러 0), 종료코드 0.

- [ ] **Step 2: 정적 빌드**

Run: `npm run build`
Expected: 성공. 라우트 목록에 `/`, `/ko/`, `/sitemap.xml`, `/robots.txt`, `/404` 만 있고 `/docs`·`/ko/docs`는 없어야 함.

- [ ] **Step 3: 산출물 확인**

```bash
ls out/index.html out/ko/index.html
ls out/screenshots
grep -c 'ss-' out/index.html
test ! -d out/docs && echo "no docs route OK"
```
Expected: 두 html 존재, `out/screenshots`에 3개 png, `ss-` 클래스 다수, docs 라우트 없음.

- [ ] **Step 4: 로컬 미리보기(선택)**

Run: `npm run start` → http://localhost:3000 열어 en/ko, 라이트/다크, 스크린샷 렌더, 단축키 표 육안 확인.

- [ ] **Step 5: 최종 커밋(있다면)**

```bash
git add -A
git commit -m "chore: verify static build" --allow-empty
```

---

## 실행 후

모든 태스크 완료 후 `feature/landing-site` 브랜치를 push 하고, 글로벌 정책대로 `gh pr create` + HEREDOC으로 PR을 생성한다(리뷰어 미지정). Netlify는 별도 사이트 연결 필요(도메인 `snapscreen.advenoh.pe.kr`) — 배포 설정은 사용자 확인 후 진행.
