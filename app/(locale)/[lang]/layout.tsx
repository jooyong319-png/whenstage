import type { Metadata, Viewport } from 'next';
import '@/app/globals.css';
import { AppHead } from '@/components/AppHead';
import { AppShell } from '@/components/AppShell';
import { LOCALES, type Locale } from '@/lib/i18nLabels';
import { getMenuData } from '@/lib/menuData';

// 멀티 루트 레이아웃(Next.js) — /ko, /en, /ja 등 로케일이 붙은 모든 실제 콘텐츠 페이지는 이 레이아웃이
// <html>을 직접 렌더링한다. params.lang을 그대로 써서 서버에서부터 정확한 lang 속성이 나가야
// (기존엔 app/layout.tsx 하나가 전체를 감싸서 lang="ko"로 고정 렌더링된 뒤 클라이언트 스크립트로
// EN/JA를 뒤늦게 패치하는 구조였음 — JS 미실행 크롤러·번역기·스크린리더엔 여전히 잘못된 값이 보였음)
// admin/404/에러 등 로케일이 없는 나머지 라우트는 형제 그룹인 app/(app)/layout.tsx가 별도로 담당한다.
// 공통 크롬(헤더/푸터/아이콘 스프라이트 등)은 두 그룹이 components/AppShell·AppHead를 함께 써서 동일하게 유지.
export const metadata: Metadata = {
  metadataBase: new URL('https://whenstage.com'),
  title: {
    default: 'WhenStage | 내한·콘서트·음원 발매·페스티벌 일정 한눈에',
    template: '%s | WhenStage',
  },
  description: '콘서트·내한 공연, 음원 발매(컴백), 페스티벌, 팬미팅 일정을 한눈에. 매일 업데이트되는 공연·발매 캘린더.',
  keywords: ['콘서트 일정', '내한 공연', '컴백 일정', '음원 발매', '페스티벌 라인업', '팬미팅', '티켓팅 일정', 'WhenStage'],
  openGraph: {
    type: 'website',
    siteName: 'WhenStage',
    locale: 'ko_KR',
    images: ['/og-image.png'],
    url: 'https://whenstage.com/',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  verification: {
    // 두 개인 이유: 첫 번째가 현재 운영 계정, 두 번째는 이전 서비스(gcalen.com)를 등록해 둔
    // 다른 구글 계정이다. gcalen.com → whenstage.com 주소 변경 도구를 쓰려면 두 속성이 같은
    // 계정에 있어야 해서 그쪽 계정으로도 이 사이트를 인증해 둔다. 주소 변경이 끝나도
    // 지우지 말 것 — 인증이 풀리면 그 계정에서 속성 접근을 잃는다.
    google: [
      'lzLVWegsUNGglPnfG4v2LZbpcqZufhIdksQHS1C9Vjc',
      '_5bLAeAAZclbsM-2zDQ7MteY4Ya9yWJTV0HRNdnE2gs',
    ],
    other: {
      'naver-site-verification': 'd8bfc5a47c5763ce011b23b05549bb4b9071cc8e',
    },
  },
  icons: { icon: '/favicon.svg', apple: '/icons/apple-touch-icon.png' },
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'WhenStage' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1220' },
  ],
  viewportFit: 'cover', // 설치 앱(노치/홈바)에서 safe-area-inset 사용 위해
};

function isLocale(v: string): v is Locale {
  return (LOCALES as string[]).includes(v);
}

// 로케일은 ko/en/ja 셋뿐이다. 이게 없으면 `/아무말` 이 `[lang]` 에 걸려 홈 화면을 200으로
// 내보낸다(soft-404) — 봇이 찌르는 주소마다 렌더·엣지 캐시가 생기던 원인(2026-11-11).
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map(lang => ({ lang }));
}

export default async function LocaleRootLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
  }
) {
  const params = await props.params;

  const {
    children
  } = props;

  const lang = isLocale(params.lang) ? params.lang : 'ko';
  const menu = await getMenuData(lang);
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2847198878846961"
          crossOrigin="anonymous"
        />
        <AppHead />
      </head>
      <body>
        <AppShell menu={menu}>{children}</AppShell>
      </body>
    </html>
  );
}
