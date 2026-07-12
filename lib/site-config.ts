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
