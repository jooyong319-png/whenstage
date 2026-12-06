import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllGames, getLastUpdated, slimPastGames } from '@/lib/games';
import { getArtistAliases, getArtistImageMap } from '@/lib/artists';
import { getAllNews } from '@/lib/news';
import { artistKeysOf } from '@/lib/types';
import { Home } from '@/components/Home';
import { UI, LOCALES, OG_LOCALE, DEFAULT_OG_IMAGE, type Locale } from '@/lib/i18nLabels';
import { localeAlternates, ORG_ID } from '@/lib/seo';

interface Props {
  params: Promise<{ lang: string }>;
}

// 홈의 오늘·D-day·예매 상태는 배포 없이도 갱신되어야 한다.
// 1시간이 지난 뒤 요청이 오면 백그라운드에서 HTML을 재생성한다.
// next.config.js의 24시간 공통 캐시에서는 홈을 제외해 Next의 ISR 정책을 따른다.
export const revalidate = 3600;

function isLocale(v: string): v is Locale {
  return (LOCALES as string[]).includes(v);
}

export async function generateStaticParams() {
  return LOCALES.map(lang => ({ lang }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const ui = UI[params.lang];
  const url = `https://whenstage.com/${params.lang}`;
  return {
    title: ui.siteName,
    description: ui.siteDescription,
    // x-default는 리다이렉트되지 않는 실제 페이지를 가리켜야 한다 — '/'는 미들웨어가 307로
    // 언어별 경로에 넘기므로 localeAlternates가 기본 언어(ko) 페이지를 직접 지정한다.
    alternates: localeAlternates('', params.lang),
    openGraph: { title: ui.siteName, description: ui.siteDescription, url, type: 'website', locale: OG_LOCALE[params.lang], images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function LocaleHomePage(props: Props) {
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang;
  const ui = UI[lang];

  const games = await getAllGames(lang);
  const lastUpdated = await getLastUpdated(lang);
  const artistAliases = await getArtistAliases();
  // 카드 이미지 맵(gameId → 최적 이미지): 콘서트 image_url 우선, 없으면 developer로 아티스트
  // 큐레이션 이미지 폴백. "다가오는 일정" 이미지 스트립이 이걸로 밋밋한 빈 카드를 줄인다.
  const artistImgs = await getArtistImageMap();
  const cardImages: Record<string, string> = {};
  for (const g of games) {
    const img = g.image_url || artistKeysOf(g.developer).map(k => artistImgs[k]).find(Boolean);
    if (img) cardImages[g.id] = img;
  }
  const serverNow = new Date().toISOString();

  // 홈 하단 "최신 소식" — 캘린더 아래 빈 공간을 실콘텐츠로 채우고, 매일 갱신되는 뉴스로
  // 크로스링크/체류시간을 늘린다. content 본문은 무거우니 카드에 필요한 필드만 추림.
  const allNews = await getAllNews(lang);
  const latestNews = allNews.slice(0, 4).map(n => ({
    slug: n.slug,
    title: n.title,
    description: n.description,
    date: n.date,
    heroImage: n.heroImage,
  }));

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ui.siteName,
    url: `https://whenstage.com/${lang}`,
    description: ui.siteDescription,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
    // 사이트링크 검색창 — Home이 ?q= 파라미터를 읽어 공연명 검색을 실행한다.
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `https://whenstage.com/${lang}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'WhenStage',
    url: 'https://whenstage.com',
    logo: { '@type': 'ImageObject', url: 'https://whenstage.com/og-image.png' },
    description: ui.siteDescription,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <Home initialGames={slimPastGames(games)} lastUpdated={lastUpdated} serverNow={serverNow} artistAliases={artistAliases} cardImages={cardImages} latestNews={latestNews} />
    </>
  );
}
