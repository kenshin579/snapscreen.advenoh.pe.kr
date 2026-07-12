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
