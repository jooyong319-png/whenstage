import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllArtists, getArtistAliases } from '@/lib/artists';
import { ArtistDirectory } from '@/components/ArtistDirectory';
import { CATEGORY_META } from '@/lib/types';
import { PageShell } from '@/components/PageShell';
import { PageHeader } from '@/components/PageHeader';
import { UI, LOCALES, OG_LOCALE, DEFAULT_OG_IMAGE, type Locale } from '@/lib/i18nLabels';
import { localeAlternates, breadcrumbLd, jsonLd } from '@/lib/seo';
import blogStyles from '@/app/blog/blog.module.css';

interface Props { params: Promise<{ lang: string }>; }
function isLocale(v: string): v is Locale { return (LOCALES as string[]).includes(v); }

export async function generateStaticParams() {
  return LOCALES.map(lang => ({ lang }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const ui = UI[params.lang];
  const url = `https://whenstage.com/${params.lang}/artist`;
  return {
    // 화면 제목은 짧아야 읽히지만, 검색 결과에는 사람이 실제로 치는 말이 나가야 한다
    title: ui.artistListMetaTitle,
    description: ui.artistListMetaDescription,
    alternates: localeAlternates('/artist', params.lang),
    openGraph: { title: ui.artistListMetaTitle, description: ui.artistListMetaDescription, url, locale: OG_LOCALE[params.lang], images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function ArtistListPage(props: Props) {
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang;
  const ui = UI[lang];
  const [artists, aliases] = await Promise.all([getAllArtists(lang), getArtistAliases()]);

  // 목록 페이지에도 경로를 알려 준다 — 상세에는 있는데 여기만 빠져 있었다
  const crumbLd = breadcrumbLd([
    { name: ui.home, url: `https://whenstage.com/${lang}` },
    { name: ui.artistListTitle, url: `https://whenstage.com/${lang}/artist` },
  ]);

  return (
    <PageShell lang={lang}>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(crumbLd) }} />
      <section className={blogStyles.indexSection}>
        <PageHeader
          icon="ic-star"
          title={ui.artistListTitle}
          subtitle={ui.artistListSubtitle}
          count={artists.length}
          countLabel={lang === 'ko' ? '아티스트' : lang === 'ja' ? 'アーティスト' : 'artists'}
        />

        {artists.length === 0 ? (
          <p className={blogStyles.empty}>{ui.artistNoEvents}</p>
        ) : (
          <ArtistDirectory lang={lang} artists={artists.map(a => ({
            name: a.name, slug: a.slug, aliases: aliases[a.slug] ?? [], image: a.image, count: a.events.length,
            upcoming: a.upcomingCount, color: CATEGORY_META[a.events[0].category].color,
          }))} />
        )}
      </section>
    </PageShell>
  );
}
