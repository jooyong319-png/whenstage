import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllGames, getGameById, getUpcomingGamesByCategory, getLastUpdated, getDupNoindexIds } from '@/lib/games';
import { getArtistBySlug, normalizeArtistKey, splitArtists, artistKeysOf, getArtistImageMap } from '@/lib/artists';
import { CATEGORY_META } from '@/lib/types';
import { getVenueBySlug, normalizeVenueKey, VENUE_CATEGORIES } from '@/lib/venues';
import { formatShortDate, calcDayDiff } from '@/lib/utils';
import { CATEGORY_LABELS, UI, CAL, LOCALES, OG_LOCALE, type Locale } from '@/lib/i18nLabels';
import type { Game } from '@/lib/types';
import { effectivePresaleEnd, hasEventEnded, eventStatusOf, eventEndDate, nextTicketOpening } from '@/lib/types';
import { PageShell } from '@/components/PageShell';
import { WishlistButton } from '@/components/WishlistButton';
import { TicketAlertButton } from '@/components/TicketAlertButton';
import { FollowButton } from '@/components/FollowButton';
import { DdayBadge } from '@/components/DdayBadge';
import { ShareButton } from '@/components/ShareButton';
import { ViewCounter } from '@/components/ViewCounter';
import { DetailCover } from '@/components/DetailCover';
import { TicketingPhase } from '@/components/TicketingPhase';
import { TicketingCtaButton } from '@/components/TicketingCtaButton';
import { ReportForm } from '@/components/ReportForm';
import { SidebarSection } from '@/components/SidebarSection';
import { RelatedEventCard } from '@/components/RelatedEventCard';
import { breadcrumbLd, jsonLd, eventStartDate, concertMetaTitle, concertMetaDescription, countryFromTimezone, wikimediaFilePage, ticketMetaTitle, withTicketLead } from '@/lib/seo';

interface Props {
  params: Promise<{ lang: string; id: string }>;
}

function isLocale(v: string): v is Locale {
  return (LOCALES as string[]).includes(v);
}

// SSG: 각 locale은 자기 언어 데이터 파일의 모든 항목으로 정적 페이지 생성(번역 개념 없음 — 국가별 독립 콘텐츠)
// 빌드에 없는 slug는 하드 404(soft-404 방지) — 콘텐츠가 모두 빌드 시점에 정해지므로 안전
export const dynamicParams = false;

export async function generateStaticParams() {
  const params: { lang: Locale; id: string }[] = [];
  for (const lang of LOCALES) {
    const games = await getAllGames(lang);
    for (const g of games) params.push({ lang, id: g.id });
  }
  return params;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const game = await getGameById(params.id, params.lang);
  if (!game) return { title: UI[params.lang].notFound };

  const url = `https://whenstage.com/${params.lang}/concert/${params.id}`;
  const ogImage = game.image_url || 'https://whenstage.com/og-image.png';
  // 제목·설명에 공연일(과 자리가 되면 공연장)을 넣는다 — 공연명만으로는 검색 결과에서
  // "언제·어디서"에 답을 못 해 노출이 클릭으로 안 이어졌다(근거는 lib/seo.ts 주석).
  // 레이아웃 title 템플릿('%s | WhenStage')이 브랜드를 뒤에 붙인다.
  // (og/twitter title은 템플릿 미적용이라 그대로 쓰되 브랜드는 도메인으로 노출)
  const venue = game.platforms?.[0] ?? null;
  // 예매가 아직 안 열렸으면 제목·설명이 티켓팅에 답한다("OO 티켓팅"이 사람들이 실제로 치는 검색어).
  // 빌드 시각 기준 — 오픈이 지나면 다음 빌드부터 공연일 제목으로 돌아간다(하루 2~4번 빌드).
  const opening = nextTicketOpening(game, new Date());
  const tz = game.timezone || 'Asia/Seoul';
  const title = opening
    ? ticketMetaTitle(game.name, game.release_date, opening.at, tz, params.lang)
    : concertMetaTitle(game.name, game.release_date, venue, params.lang);
  const baseDesc = concertMetaDescription({
    release_date: game.release_date,
    venue,
    artist: game.developer,
    description: game.description,
    categoryLabel: CATEGORY_LABELS[params.lang][game.category],
  });
  const desc = opening ? withTicketLead(baseDesc, opening.at, tz, opening.kind, params.lang) : baseDesc;

  return {
    title,
    description: desc,
    alternates: { canonical: url },
    // 같은 가수의 다른 공연과 설명이 절반 이상 같으면(투어를 도시별로 나누며 복사한 경우) 묶음 대표만 색인한다
    // — 리서처가 설명을 도시별로 다시 쓰면 다음 빌드에서 저절로 풀린다(lib/descDup.ts)
    ...((await getDupNoindexIds(params.lang)).has(game.id) ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description: desc, url, type: 'article', locale: OG_LOCALE[params.lang], images: [{ url: ogImage }] },
    twitter: { card: 'summary_large_image', title, description: desc, images: [ogImage] },
  };
}

export default async function LocaleGamePage(props: Props) {
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang;
  const ui = UI[lang];
  const t = CAL[lang];

  const game = await getGameById(params.id, lang);
  if (!game) notFound();

  const lastUpdatedIso = await getLastUpdated(lang);
  const dateStr = game.release_date_approx
    ? ui.tba
    : new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : lang === 'ja' ? 'ja-JP' : 'ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(
        new Date(game.release_date)
      );

  const related: Game[] = (await getUpcomingGamesByCategory(game.category, lang))
    .filter(g => g.id !== game.id)
    .sort((a, b) => a.release_date.localeCompare(b.release_date))
    .slice(0, 6);

  // 관련 카드 이미지 맵: 콘서트 image_url 우선, 없으면 developer로 아티스트 큐레이션 이미지 폴백.
  const artistImgs = await getArtistImageMap();
  const relImg = (g: Game): string | null =>
    g.image_url || (artistKeysOf(g.developer).map(k => artistImgs[k]).find(Boolean) ?? null);

  const isUpcoming = (g: Game) => g.release_date_approx || calcDayDiff(eventEndDate(g)) >= 0;

  // 아티스트가 여럿인 공연은 첫 번째(대표) 아티스트 기준으로 팔로우 버튼·'다른 일정'을 보여준다.
  const artistNames = game.developer ? splitArtists(game.developer) : [];
  const artist = artistNames.length > 0 ? await getArtistBySlug(normalizeArtistKey(artistNames[0]), lang) : null;
  const artistOthers = artist
    ? artist.events.filter(g => g.id !== game.id && isUpcoming(g)).slice(0, 3)
    : [];

  const venue = VENUE_CATEGORIES.has(game.category) && game.platforms.length > 0
    ? await getVenueBySlug(normalizeVenueKey(game.platforms[0]), lang)
    : null;
  const venueOthers = venue
    ? venue.events.filter(g => g.id !== game.id && isUpcoming(g)).slice(0, 3)
    : [];

  const artistLabel = lang === 'ko' ? `${artist?.name}의 다른 일정` : lang === 'ja' ? `${artist?.name}の他の予定` : `More from ${artist?.name}`;
  const venueLabel = lang === 'ko' ? `${venue?.name}의 다른 일정` : lang === 'ja' ? `${venue?.name}の他の公演` : `More at ${venue?.name}`;
  const seeAllArtist = lang === 'ko' ? '아티스트 페이지 전체보기' : lang === 'ja' ? 'アーティストページ全体を見る' : 'See full artist page';
  const seeAllVenue = lang === 'ko' ? '공연장 페이지 전체보기' : lang === 'ja' ? '会場ページ全体を見る' : 'See full venue page';

  const sidebar = (artistOthers.length > 0 || venueOthers.length > 0) ? (
    <>
      {artistOthers.length > 0 && artist && (
        <SidebarSection title={artistLabel} moreHref={`/${lang}/artist/${encodeURIComponent(artist.slug)}`} moreLabel={seeAllArtist}>
          {artistOthers.map(g => <RelatedEventCard key={g.id} game={g} lang={lang} dateText={formatShortDate(g.release_date)} />)}
        </SidebarSection>
      )}
      {venueOthers.length > 0 && venue && (
        <SidebarSection title={venueLabel} moreHref={`/${lang}/venue/${encodeURIComponent(venue.slug)}`} moreLabel={seeAllVenue}>
          {venueOthers.map(g => <RelatedEventCard key={g.id} game={g} lang={lang} dateText={formatShortDate(g.release_date)} />)}
        </SidebarSection>
      )}
    </>
  ) : undefined;

  const isVenueEvent = VENUE_CATEGORIES.has(game.category);
  // 취소·연기 — description 맨 앞 표기에서 읽는다(lib/types.ts eventStatusOf)
  const status = eventStatusOf(game);
  // 지난 공연 — 서버(빌드 시각) 판정이라 늦게 바뀔 수는 있어도 **일찍 '종료'가 뜨지는 않는다**.
  // 크롤러가 읽을 수 있게 서버에서 그린다(D-day 배지는 클라이언트라 크롤러엔 안 보인다).
  const ended = isVenueEvent && hasEventEnded(game, new Date());
  // 끝났거나 취소·연기된 공연에서 갈 곳 — 같은 아티스트의 다음 공연, 없으면 같은 공연장의 다음 공연.
  // 지난 공연 페이지로 들어온 검색 유입을 막다른 길에서 살아 있는 일정으로 넘긴다.
  // 라벨에 출처를 밝힌다 — 공연장 쪽으로 넘어갔는데 그냥 '다음 공연'이라고 쓰면 같은 아티스트의
  // 공연으로 오해한다(김용빈 취소 페이지에서 다른 가수 공연이 '다음 공연'으로 떴다).
  const canBook = status === 'scheduled' && !ended;
  const needsNext = status !== 'scheduled' || ended;
  const nextShow = needsNext ? (artistOthers[0] ?? venueOthers[0] ?? null) : null;
  const nextLabel = !nextShow ? '' : artistOthers[0]
    ? (lang === 'ko' ? `${artist?.name}의 다음 공연` : lang === 'ja' ? `${artist?.name}の次の公演` : `${artist?.name}'s next show`)
    : (lang === 'ko' ? `${venue?.name}의 다음 공연` : lang === 'ja' ? `${venue?.name}の次の公演` : `Next show at ${venue?.name}`);
  // 끝난 공연은 offers를 내보내지 않는다 — 이미 내려간 예매 페이지를 "InStock"으로 알리는
  // 꼴이라 검색결과에 죽은 링크가 그대로 나간다(§4-6). 여기는 서버(SSG)라 빌드 시각 기준이지만
  // 리서처 push로 하루 2회 재빌드되므로 지연은 최대 반나절이고, 화면 CTA는 클라이언트에서
  // 따로 판정한다(useEventEnded).
  const ticketUrl = hasEventEnded(game, new Date()) || status === 'cancelled'
    ? null
    : game.general_sale_url || game.presale_url || null;
  const eventUrl = `https://whenstage.com/${lang}/concert/${params.id}`;
  const ogImg = game.image_url || 'https://whenstage.com/og-image.png';
  const startDate = eventStartDate(game.release_date, game.release_time, game.timezone);
  const festEnd = game.festival_days && game.festival_days.length > 0
    ? game.festival_days[game.festival_days.length - 1].date
    : null;
  // endDate는 아는 만큼만 쓴다. 다일 공연(페스티벌)은 마지막 날이 명확하고, 시작 시각을 모르는
  // 공연은 "그 날 하루"로 보면 되므로 release_date를 그대로 종료일로 쓴다(startDate도 날짜 단위라
  // 정밀도가 맞음). 시작 시각까지 아는 공연은 끝나는 시각을 알 방법이 없어 생략한다 — 임의로
  // 몇 시간을 더하면 검색 결과에 없는 사실이 표기된다.
  const endDate = festEnd && festEnd > game.release_date
    ? festEnd
    : (!game.release_time ? game.release_date : null);
  // performer는 단독 아티스트(developer)뿐 아니라 페스티벌 데이별 라인업까지 합친다 —
  // 라인업은 데이터에 이미 있는데 구조화 데이터에선 안 쓰이고 있었다(단독 아티스트가 없는
  // 페스티벌이 performer 누락으로 잡히던 원인). 중복 표기는 제거.
  const performerNames = Array.from(new Set([
    ...artistNames,
    ...(game.festival_days?.flatMap(d => d.lineup) ?? []),
  ]));
  const venueName = game.platforms[0] || game.name; // location은 필수 — 없으면 공연명으로 폴백
  // address는 PostalAddress로 낸다. 예전엔 `address: venueName`처럼 **공연장 이름을 주소 자리에**
  // 그대로 넣었는데, 그건 주소가 아니라서 사실과 다르다(2026-09-21 외부 점검 지적).
  // 번지·도시는 데이터에 없으므로 지어내지 않고, timezone에서 확실히 유도되는 국가만 채운다
  // ("아는 만큼만" — wiki/seo.md). 타임존을 모르는 지역이면 기존 문자열 방식으로 물러난다.
  const countryCode = countryFromTimezone(game.timezone);
  const placeAddress = countryCode
    ? { '@type': 'PostalAddress', addressCountry: countryCode }
    : venueName;

  // 실제 공연(콘서트/페스티벌/팬미팅) = MusicEvent(location 필수 항상 채움).
  // 음원 발매 = MusicAlbum(물리적 장소가 없어 Event의 location 필수 요건에서 자유 → soft 에러 방지).
  const eventLd = isVenueEvent
    ? {
        '@context': 'https://schema.org',
        '@type': 'MusicEvent',
        name: game.name,
        image: ogImg,
        startDate,
        ...(endDate ? { endDate } : {}),
        // 취소·연기는 구글 이벤트 결과에 그대로 표시된다(취소된 공연을 '예정'으로 알리지 않는다)
        eventStatus: status === 'cancelled' ? 'https://schema.org/EventCancelled'
          : status === 'postponed' ? 'https://schema.org/EventPostponed'
          : 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: venueName, address: placeAddress },
        ...(performerNames.length > 0
          ? { performer: performerNames.map(n => ({ '@type': 'MusicGroup', name: n })) }
          : {}),
        // organizer.url에는 주최사 URL이 들어가야 한다 — 예전엔 여기 우리 페이지(eventUrl)를
        // 넣었는데, 그건 "주최사 홈페이지가 whenstage"라고 주장하는 잘못된 표기라 뺐다.
        // 주최사 URL은 데이터에 없다(추가되면 그때 채운다).
        ...(game.publisher ? { organizer: { '@type': 'Organization', name: game.publisher } } : {}),
        ...(ticketUrl
          ? {
              offers: {
                '@type': 'Offer',
                url: ticketUrl,
                availability: 'https://schema.org/InStock',
                // validFrom은 그 offers.url로 실제 살 수 있게 되는 시점 — 일반예매 URL이면
                // 일반예매 시작, 선예매 URL(일반예매 URL이 없어 폴백된 경우)이면 선예매 시작.
                ...(game.general_sale_url && game.general_sale_datetime
                  ? { validFrom: game.general_sale_datetime }
                  : !game.general_sale_url && game.presale_datetime
                    ? { validFrom: game.presale_datetime }
                    : {}),
              },
            }
          : {}),
        description: game.description ?? '',
        inLanguage: lang,
        url: eventUrl,
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'MusicAlbum',
        name: game.name,
        image: ogImg,
        datePublished: game.release_date,
        ...(artistNames.length > 0 ? { byArtist: artistNames.map(n => ({ '@type': 'MusicGroup', name: n })) } : {}),
        ...(game.publisher ? { publisher: { '@type': 'Organization', name: game.publisher } } : {}),
        description: game.description ?? '',
        inLanguage: lang,
        url: eventUrl,
      };
  const crumbLd = breadcrumbLd([
    { name: 'WhenStage', url: `https://whenstage.com/${lang}` },
    { name: game.name, url: `https://whenstage.com/${lang}/concert/${params.id}` },
  ]);

  return (
    <PageShell lang={lang} sidebar={sidebar}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(eventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbLd) }} />
      <article className="concert-detail">
        <div className="detail-head">
          <span className={`category-tag cat-bg-${game.category}`}>{CATEGORY_LABELS[lang][game.category]}</span>
          <DdayBadge releaseDate={game.release_date} endDate={eventEndDate(game)} approx={game.release_date_approx} category={game.category} status={status} ticketAt={nextTicketOpening(game, new Date())?.at} timezone={game.timezone} />
        </div>
        <h1>{game.name}</h1>
        {(status !== 'scheduled' || ended) && (
          <div className={`event-status-notice ${status !== 'scheduled' ? 'is-' + status : 'is-ended'}`} role="status">
            <p className="event-status-text">
              {status === 'cancelled' ? t.cancelledNotice : status === 'postponed' ? t.postponedNotice : t.endedNotice}
            </p>
            {nextShow && (
              <a className="event-status-next" href={`/${lang}/concert/${encodeURIComponent(nextShow.id)}`}>
                <span className="event-status-next-label">{nextLabel}</span>
                <span className="event-status-next-name">{nextShow.name}</span>
                <span className="event-status-next-date">
                  {nextShow.release_date_approx ? ui.tba : formatShortDate(nextShow.release_date)}
                  {nextShow.platforms?.[0] ? ` · ${nextShow.platforms[0]}` : ''}
                </span>
              </a>
            )}
          </div>
        )}
        <p className="release-date">
          <strong>{ui.releaseDate}:</strong> {dateStr}
        </p>
        {isVenueEvent && game.platforms.length > 0 && (
          <p className="show-place"><svg className="ic" aria-hidden="true"><use href="#ic-pin" /></svg>{game.platforms.join(' · ')}</p>
        )}
        <div className="detail-actions booking">
          {game.presale_url && canBook && (
            <TicketingCtaButton
              url={game.presale_url}
              endDateTime={effectivePresaleEnd(game)}
              event={game}
              openLabel={t.goToPresale}
              closedLabel={t.presaleClosedLabel}
            />
          )}
          {game.general_sale_url && canBook && (
            <TicketingCtaButton
              url={game.general_sale_url}
              endDateTime={game.general_sale_end_datetime}
              event={game}
              openLabel={t.goToGeneralSale}
              closedLabel={t.generalSaleClosedLabel}
            />
          )}
          <WishlistButton id={game.id} className="detail-link" />
        </div>
        {/* 예매가 먼저다(2026-10-13) — 사람들이 이 페이지에서 찾는 건 "언제 예매가 열리나"라서
            예매 일정을 커버 이미지보다 위에 둔다. 아직 안 열렸으면 바로 옆에서 알림을 켤 수 있게 한다 */}
        {canBook && game.presale && (
          <>
            <TicketingPhase label={t.presaleTag} startDateTime={game.presale_datetime} endDateTime={effectivePresaleEnd(game)} timezone={game.timezone} />
          </>
        )}
        {canBook && game.general_sale && (
          <>
            <TicketingPhase label={t.generalSaleTag} startDateTime={game.general_sale_datetime} endDateTime={game.general_sale_end_datetime} timezone={game.timezone} />
          </>
        )}
        {/* 링크 미확보 안내는 한 번만 — 선예매·일반예매마다 반복하면 예매 일정보다 안내가 더 크다 */}
        {canBook && ((game.presale && !game.presale_url) || (game.general_sale && !game.general_sale_url)) && (
          <p className="prereg-info">
            <svg className="ic" aria-hidden="true"><use href="#ic-bell" /></svg>
            {t.ticketingLinkPending}
          </p>
        )}
        {canBook && nextTicketOpening(game, new Date()) && (
          <div className="ticket-alert">
            <TicketAlertButton id={game.id} />
            <p className="ticket-alert-hint">{t.ticketAlertHint}</p>
          </div>
        )}
        {game.image_url && (
          <>
            <DetailCover imageUrl={game.image_url} alt={game.name} category={game.category} />
            {/* 이미지 출처 표기 — 이 사이트 이미지의 절대다수가 위키미디어 커먼즈이고 대부분
                CC 라이선스라 저작자·라이선스 표시가 의무다. 저작자명은 데이터에 없지만 커먼즈
                파일 페이지 링크는 이미지 URL에서 유도되고, 그 페이지에 둘 다 적혀 있다.
                아티스트 페이지엔 이미 같은 표기가 있었는데 공연 상세만 빠져 있었다. */}
            <p className="detail-image-credit">
              {ui.eventImageSourceNote}
              {wikimediaFilePage(game.image_url) && (
                <>
                  {' '}
                  <a href={wikimediaFilePage(game.image_url)!} target="_blank" rel="noopener nofollow">
                    {ui.eventImageWikimediaLink}
                  </a>
                </>
              )}
            </p>
          </>
        )}
        {game.description && <p className="desc">{game.description}</p>}
        {game.festival_days && game.festival_days.length > 0 && (
          <ul className="detail-festival-days">
            {game.festival_days.map(day => (
              <li key={day.date}><strong>{day.date}</strong>{day.lineup.join(', ')}</li>
            ))}
          </ul>
        )}
        <ul className="detail-meta">
          {game.developer && (
            <li>
              <strong>{ui.developer}</strong>
              {artistNames.map((artistName, i) => (
                <span key={artistName}>
                  {i > 0 && ', '}
                  <a href={`/${lang}/artist/${encodeURIComponent(normalizeArtistKey(artistName))}`} className="detail-artist-link">
                    {artistName}
                  </a>
                </span>
              ))}
              {/* 이 공연이 끝나도 이 가수의 다음 공연을 받게 — 1회 방문을 재방문으로 바꾸는 자리 */}
              {artist && <FollowButton lang={lang} artistKey={artist.slug} artistName={artist.name} size="sm" />}
            </li>
          )}
          {game.publisher && <li><strong>{ui.publisher}</strong>{game.publisher}</li>}
          {game.platforms.length > 0 && (
            <li>
              <strong>{ui.platforms}</strong>
              {VENUE_CATEGORIES.has(game.category) ? (
                game.platforms.map((p, i) => (
                  <span key={p}>
                    {i > 0 && ', '}
                    <a href={`/${lang}/venue/${encodeURIComponent(normalizeVenueKey(p))}`} className="detail-artist-link">{p}</a>
                  </span>
                ))
              ) : (
                game.platforms.join(', ')
              )}
            </li>
          )}
          {game.genres.length > 0 && <li><strong>{ui.genres}</strong>{game.genres.join(', ')}</li>}
        </ul>
        <div className="detail-actions">
          <ShareButton url={`/${lang}/concert/${game.id}`} title={game.name} className="detail-link" />
          {game.source_url && (
            <a className="detail-link" href={game.source_url} target="_blank" rel="noopener">{ui.source} →</a>
          )}
          <ViewCounter gameId={game.id} />
        </div>

        <ReportForm
          kind="ticketing_link"
          targetType="concert"
          targetId={game.id}
          locale={lang}
          buttonLabel={t.reportTicketingLabel}
          placeholder={t.reportTicketingPlaceholder}
          successLabel={t.reportSuccess}
          submitLabel={t.reportSubmit}
          contactLabel={t.reportContactPlaceholder}
          cancelLabel={t.reportCancel}
        />

        {related.length > 0 && (
          <section className="detail-related">
            <div className="related-grid">
              {related.map(r => {
                const img = relImg(r);
                const cat = CATEGORY_META[r.category];
                return (
                  <a key={r.id} href={`/${lang}/concert/${r.id}`} className="related-card" style={{ ['--cat' as string]: cat.color }}>
                    <span className="related-thumb">
                      {img ? (
                        <img src={img} alt="" aria-hidden="true" loading="lazy" />
                      ) : (
                        <span className="related-thumb-ph" aria-hidden="true">
                          <svg className="ic"><use href={`#${cat.icon}`} /></svg>
                        </span>
                      )}
                    </span>
                    <span className="related-body">
                      <span className="related-badge" style={{ background: cat.color }}>{CATEGORY_LABELS[lang][r.category]}</span>
                      <span className="related-name">{r.name}</span>
                      <span className="related-date">{formatShortDate(r.release_date)}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </article>
    </PageShell>
  );
}
