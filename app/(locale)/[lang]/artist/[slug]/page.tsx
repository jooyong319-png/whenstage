import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllArtists, getArtistBySlug, isArtistIndexable } from '@/lib/artists';
import { PageShell } from '@/components/PageShell';
import { FollowButton } from '@/components/FollowButton';
import { EventList } from '@/components/EventList';
import { ArtistAvatar } from '@/components/ArtistAvatar';
import { SidebarSection } from '@/components/SidebarSection';
import { RelatedArtistCard } from '@/components/RelatedArtistCard';
import { resolveActivity } from '@/lib/artistActivity';
import { UI, CAL, LOCALES, OG_LOCALE, DEFAULT_OG_IMAGE, type Locale } from '@/lib/i18nLabels';
import { ReportForm } from '@/components/ReportForm';
import { breadcrumbLd, jsonLd } from '@/lib/seo';
import styles from '@/app/blog/blog.module.css';
import artistStyles from '../artist.module.css';

interface Props { params: Promise<{ lang: string; slug: string }>; }
function isLocale(v: string): v is Locale { return (LOCALES as string[]).includes(v); }

// 빌드에 없는 slug는 하드 404(soft-404 방지) — 콘텐츠가 모두 빌드 시점에 정해지므로 안전
export const dynamicParams = false;

export async function generateStaticParams() {
  const params: { lang: Locale; slug: string }[] = [];
  for (const lang of LOCALES) {
    const artists = await getAllArtists(lang);
    for (const a of artists) params.push({ lang, slug: a.slug });
  }
  return params;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const artist = await getArtistBySlug(params.slug, params.lang);
  if (!artist) return { title: UI[params.lang].notFound };
  const url = `https://whenstage.com/${params.lang}/artist/${encodeURIComponent(artist.slug)}`;
  const countTxt = `${artist.name} · ${artist.events.length}${params.lang === 'ko' ? '개 일정' : params.lang === 'ja' ? '件' : ' events'}`;
  const desc = artist.bio ? `${artist.bio.text} (${countTxt})` : countTxt;
  return {
    title: artist.name,
    description: desc,
    alternates: { canonical: url },
    // 소개문도 일정 묶음도 없는 껍데기 페이지는 색인 제외(follow는 유지 — 링크는 계속 따라가게)
    ...(isArtistIndexable(artist) ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: artist.name, description: desc, url, locale: OG_LOCALE[params.lang], images: artist.image ? [{ url: artist.image }] : [DEFAULT_OG_IMAGE] },
  };
}

export default async function ArtistDetailPage(props: Props) {
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang;
  const ui = UI[lang];
  const t = CAL[lang];
  const artist = await getArtistBySlug(params.slug, lang);
  if (!artist) notFound();

  const activity = resolveActivity(artist.bio?.activity, artist.events);
  const activityTitle = { ko: 'WhenStage 활동 기록', en: 'From the WhenStage archive', ja: '公演・リリース記録から' }[lang];

  const others = (await getAllArtists(lang))
    .filter(a => a.slug !== artist.slug && a.upcomingCount > 0)
    .slice(0, 4);
  const popularLabel = lang === 'ko' ? '이런 아티스트는 어때요?' : lang === 'ja' ? '他にはこんなアーティストも' : 'You might also like';
  const seeAll = lang === 'ko' ? '아티스트 전체 목록' : lang === 'ja' ? 'アーティスト一覧' : 'See all artists';
  const sidebar = others.length > 0 ? (
    <SidebarSection title={popularLabel} moreHref={`/${lang}/artist`} moreLabel={seeAll}>
      {others.map(a => (
        <RelatedArtistCard
          key={a.slug}
          href={`/${lang}/artist/${encodeURIComponent(a.slug)}`}
          name={a.name}
          image={a.image}
          metaText={`${a.upcomingCount}${ui.artistUpcomingCount}`}
        />
      ))}
    </SidebarSection>
  ) : undefined;

  const artistLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    name: artist.name,
    url: `https://whenstage.com/${lang}/artist/${encodeURIComponent(artist.slug)}`,
    ...(artist.image ? { image: artist.image } : {}),
    ...(artist.bio?.text ? { description: artist.bio.text } : {}),
  };

  const crumbLd = breadcrumbLd([
    { name: 'WhenStage', url: `https://whenstage.com/${lang}` },
    { name: lang === 'ja' ? 'アーティスト' : lang === 'en' ? 'Artists' : '아티스트', url: `https://whenstage.com/${lang}/artist` },
    { name: artist.name, url: `https://whenstage.com/${lang}/artist/${encodeURIComponent(artist.slug)}` },
  ]);

  return (
    <PageShell lang={lang} sidebar={sidebar}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(artistLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbLd) }} />
      <article className={styles.post}>
        <a href={`/${lang}/artist`} className={styles.backLink}>{ui.backToList}</a>
        <header className={styles.postHeader}>
          <div className={artistStyles.headerRow}>
            <ArtistAvatar src={artist.image} name={artist.name} />
            <div className={artistStyles.headerText}>
              <h1 className={styles.postH1}>{artist.name}</h1>
              {/* 팔로우 = 이 가수의 새 공연·예매 오픈 알림 — 사이트를 다시 찾을 이유(2026-10-13) */}
              <div className={artistStyles.followRow}>
                <FollowButton lang={lang} artistKey={artist.slug} artistName={artist.name} />
              </div>
              <p className={styles.postLead}>
                {artist.events.length}{lang === 'ko' ? '개 일정' : lang === 'ja' ? '件' : ' events'}
                {artist.upcomingCount > 0 ? ` · ${artist.upcomingCount}${ui.artistUpcomingCount}` : ''}
              </p>
            </div>
          </div>
        </header>

        {artist.image && <p className={artistStyles.imageSourceNote}>{ui.artistImageSourceNote}</p>}

        <ReportForm
          kind="artist_info"
          targetType="artist"
          targetId={artist.slug}
          locale={lang}
          buttonLabel={t.reportArtistLabel}
          placeholder={t.reportArtistPlaceholder}
          successLabel={t.reportSuccess}
          submitLabel={t.reportSubmit}
          contactLabel={t.reportContactPlaceholder}
          cancelLabel={t.reportCancel}
        />

        {artist.bio && (
          <div className={artistStyles.bioSection}>
            <p className={artistStyles.bioText}>{artist.bio.text}</p>
            {(artist.bio.agency || artist.bio.members || artist.bio.debut) && (
              <div className={artistStyles.factGrid}>
                {artist.bio.agency && (
                  <div className={artistStyles.factCard}>
                    <span className={artistStyles.factLabel}>{ui.bioAgency}</span>
                    <span className={artistStyles.factValue}>{artist.bio.agency}</span>
                  </div>
                )}
                {artist.bio.members && (
                  <div className={artistStyles.factCard}>
                    <span className={artistStyles.factLabel}>{ui.bioMembers}</span>
                    <span className={artistStyles.factValue}>{artist.bio.members}</span>
                  </div>
                )}
                {artist.bio.debut && (
                  <div className={artistStyles.factCard}>
                    <span className={artistStyles.factLabel}>{ui.bioDebut}</span>
                    <span className={artistStyles.factValue}>{artist.bio.debut}</span>
                  </div>
                )}
              </div>
            )}
            {activity && (
              <section className={artistStyles.activity}>
                <h2>{activityTitle}</h2>
                <p>{activity.text}</p>
                <ul>
                  {activity.sources.map(event => (
                    <li key={event.id}>
                      <a href={`/${lang}/concert/${encodeURIComponent(event.id)}`}>
                        <time dateTime={event.release_date}>{event.release_date.replaceAll('-', '.')}</time>
                        <span>{event.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {artist.events.length === 0 ? (
          <p className={styles.empty}>{ui.artistNoEvents}</p>
        ) : (
          <EventList events={artist.events} serverNow={new Date().toISOString()} />
        )}
      </article>
    </PageShell>
  );
}
