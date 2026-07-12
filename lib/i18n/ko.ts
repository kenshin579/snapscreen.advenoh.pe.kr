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
    shotAlt: '도구 레일과 인스펙터 패널이 있는 SnapScreen 주석 편집기',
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
