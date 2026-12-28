'use client';
import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { trackEvent } from '@/lib/analytics';
import { motion, AnimatePresence } from 'motion/react';
import type { Game, FilterState } from '@/lib/types';
import { artistKeysOf } from '@/lib/types';
import { formatShortDate, kstDateOnly, parseDateOnly } from '@/lib/utils';
import { CalendarView } from './CalendarView';
import { ListView } from './ListView';
import { UpcomingStrip } from './UpcomingStrip';
import { TicketingBoard } from './TicketingBoard';
import { FollowNudge } from './FollowNudge';
import { HeroSpotlight } from './HeroSpotlight';
import { LatestNews, type LatestNewsItem } from './LatestNews';
import { GameModal } from './GameModal';
import { useWishlist } from '@/hooks/useWishlist';
import { useWishlistFilter } from '@/hooks/useWishlistFilter';
import { useLocale } from '@/hooks/useLocale';
import { CAL, UI } from '@/lib/i18nLabels';
import { ServerNowProvider } from '@/hooks/useLiveNow';
import styles from './Home.module.css';

interface HomeProps {
  initialGames: Game[];
  lastUpdated: string;
  serverNow: string;
  artistAliases: Record<string, string[]>;
  cardImages: Record<string, string>;
  latestNews: LatestNewsItem[];
}

export function Home({ initialGames, lastUpdated, serverNow, artistAliases, cardImages, latestNews }: HomeProps) {
  const lang = useLocale();
  const t = CAL[lang];
  const [filters, setFilters] = useState<FilterState>({
    category: null,
    platform: null,
    days: -1,          // 기간 필터 제거(월 탭/월 네비가 스코프 담당) → 날짜 무하한(-1=전체).
    search: '',
    wishlistOnly: false,
  });
  // 검색어가 있으면 리스트(검색 결과), 없으면 캘린더 — 별도 토글 없이 검색 여부로 자동 전환.
  const showList = filters.search.trim().length > 0;
  const [calendarCursor, setCalendarCursor] = useState<Date>(() => {
    const d = kstDateOnly(serverNow);
    d.setDate(1);
    return d;
  });
  // 날짜 의존 렌더용 '현재 시각'. SSR/첫 렌더는 serverNow로 고정(하이드레이션 일치),
  // mount 후 실제 현재 시각으로 교체 → D-day·오늘 셀이 클라에서 정확.
  const [now, setNow] = useState<Date>(() => kstDateOnly(serverNow));
  const [openGameId, setOpenGameId] = useState<string | null>(null);

  const wishlist = useWishlist();
  const wishFilter = useWishlistFilter(); // 위시만 보기 토글 — 본문 상단행 ★(§F)
  const wishlistOnly = wishFilter.on;
  const wishToggleRef = useRef<HTMLButtonElement>(null);
  const emptyWishlist = wishlistOnly && !initialGames.some(game => wishlist.has(game.id));
  const wishlistCopy = lang === 'en'
    ? { title: 'No saved events in this region yet', description: 'Open an event and choose Favorite to find it here.', active: 'Showing saved events only', reset: 'View all events' }
    : lang === 'ja'
      ? { title: 'この地域のお気に入りはまだありません', description: '公演の詳細で「お気に入り」を押すと、ここで確認できます。', active: 'お気に入りのみ表示中', reset: 'すべての予定を見る' }
      : { title: '이 지역에 찜한 공연이 아직 없어요', description: '공연 상세에서 찜하기를 누르면 여기서 모아볼 수 있어요.', active: '찜한 일정만 보고 있어요', reset: '전체 일정 보기' };
  const showAllEvents = () => {
    if (wishlistOnly) wishFilter.toggle();
    setFilters(f => ({ ...f, search: '', category: null, platform: null, days: -1 }));
    const month = new Date(now); month.setDate(1); setCalendarCursor(month);
    wishToggleRef.current?.focus();
  };


  // mount 직후 1회: 실제 현재 시각/이번 달로 교체 (하이드레이션 이후라 에러 아님)
  useEffect(() => {
    const real = kstDateOnly(new Date().toISOString());
    setNow(real);
    const m = new Date(real);
    m.setDate(1);
    setCalendarCursor(m);
    // 사이트링크 검색창(SearchAction) 등에서 ?q= 로 들어오면 검색 실행
    try {
      const q = new URLSearchParams(window.location.search).get('q');
      if (q) setFilters(f => ({ ...f, search: q }));
    } catch { /* no-op */ }
  }, []);

  // 모달 열기 + URL 변경 (인스타 스타일)
  const openModal = useCallback((id: string) => {
    setOpenGameId(id);
    try {
      const desiredPath = `/${lang}/concert/${id}`;
      if (window.location.pathname !== desiredPath) {
        window.history.pushState({ modal: id }, '', desiredPath);
      }
    } catch { /* no-op */ }
  }, [lang]);

  // 모달 닫기 + URL 복귀
  const closeModal = useCallback((skipHistory = false) => {
    setOpenGameId(null);
    if (!skipHistory) {
      try {
        if (window.history.state?.modal) {
          window.history.back();
        }
      } catch { /* no-op */ }
    }
  }, []);

  // popstate 처리 (뒤로/앞으로)
  useEffect(() => {
    const onPop = () => {
      const m = window.location.pathname.match(/^\/(?:ko|en|ja)\/concert\/([^/]+)$/);
      if (m && initialGames.some(g => g.id === m[1])) {
        setOpenGameId(m[1]);
      } else {
        setOpenGameId(null);
      }
    };
    window.addEventListener('popstate', onPop);
    // 초기 URL이 /[lang]/concert/[id]면 모달 열기
    onPop();
    return () => window.removeEventListener('popstate', onPop);
  }, [initialGames]);

  // 필터 적용
  const filteredGames = useMemo(() => {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const future = new Date(today);
    if (filters.days > 0) future.setDate(today.getDate() + filters.days);

    return initialGames.filter(g => {
      if (filters.category && g.category !== filters.category) return false;
      if (wishlistOnly && !wishlist.has(g.id)) return false;

      if (filters.search) {
        const q = filters.search.toLowerCase();
        // 이벤트 제목만으로는 부족함(예: "BIGBANG 2026 WORLD TOUR IN GOYANG"엔 "빅뱅"이 아예
        // 없음) — developer(아티스트명) 원문도 직접 매치 대상에 넣는다.
        const nameMatch = g.name.toLowerCase().includes(q);
        const devKeys = artistKeysOf(g.developer);
        const devMatch = g.developer ? g.developer.toLowerCase().includes(q) : false;
        // "bigbang" 검색으로 "빅뱅"이 나오게(역방향도) — 큐레이션된 영문/로마자 별칭
        // (data/artist-aliases.json) 중 하나라도 검색어를 포함하면 매치로 본다.
        const aliasMatch = devKeys.some(k => (artistAliases[k] ?? []).some(a => a.toLowerCase().includes(q)));
        if (!nameMatch && !devMatch && !aliasMatch) return false;
      }

      if (filters.platform) {
        const platforms = g.platforms.map(p => p.toLowerCase());
        if (!platforms.some(p => p.includes(filters.platform!.toLowerCase()))) return false;
      }

      // 기간 필터: 과거 게임은 항상 통과, days > 0이면 미래 상한만 적용
      if (filters.days > 0) {
        const r = parseDateOnly(g.release_date);
        if (r > future) return false;
      }

      return true;
    });
  }, [initialGames, filters, wishlist.ids, wishlistOnly, now]);

  // 리스트 전용: '오늘 이후' 하한 적용(캘린더 공유 filteredGames는 무하한 → 과거 달 탐색 보존).
  // 기간 '전체 (과거 포함)'(-1) 선택 시에만 과거 복원. 하한은 now(KST, mount 후) 기준이라 SSR 안전.
  const listGames = useMemo(() => {
    if (filters.days === -1) return filteredGames;
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    return filteredGames.filter(g => parseDateOnly(g.release_date) >= today);
  }, [filteredGames, filters.days, now]);


  const openGame = openGameId ? initialGames.find(g => g.id === openGameId) ?? null : null;

  const ui = UI[lang];

  // 검색어 → GA4 (2026-10-13). 사람들이 직접 입력하는 이름이 니즈를 가장 직접적으로 보여준다.
  // 타이핑 중간 글자까지 보내지 않도록 입력이 1.2초 멈췄을 때 한 번, 같은 검색어는 한 번만.
  // view_search_results + search_term은 GA4 기본 '검색어' 측정기준으로 잡힌다(등록 불필요).
  const lastSearchRef = useRef('');
  useEffect(() => {
    const term = filters.search.trim();
    if (term.length < 2 || term === lastSearchRef.current) return;
    const timer = setTimeout(() => {
      lastSearchRef.current = term;
      trackEvent('view_search_results', { search_term: term.slice(0, 100), results_count: listGames.length });
    }, 1200);
    return () => clearTimeout(timer);
  }, [filters.search, listGames.length]);

  // 히어로 마퀴 티커 — 확정일(approx 제외) 다가오는 일정 중 가까운 순 10개(실데이터, 장식 아님)
  const tickerItems = useMemo(() => {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    return initialGames
      .filter(g => !g.release_date_approx && parseDateOnly(g.release_date) >= today)
      .sort((a, b) => a.release_date.localeCompare(b.release_date))
      .slice(0, 10);
  }, [initialGames, now]);

  // 캘린더 아래 "다가오는 일정" 스트립용 — 카테고리/찜 필터 반영(filteredGames 기반), 오늘 이후만,
  // 가까운 순 12개. 캘린더의 빈 공간을 이미지 카드로 채운다.
  const upcomingForStrip = useMemo(() => {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    return filteredGames
      .filter(g => g.release_date_approx || parseDateOnly(g.release_date) >= today)
      .sort((a, b) => a.release_date.localeCompare(b.release_date))
      .slice(0, 12);
  }, [filteredGames, now]);

  // 히어로 시네마틱 스포트라이트 캐러셀 — 다가오는 확정 일정 중 "이미지가 있는" 대형 공연
  // (콘서트/페스티벌 우선, 그 다음 나머지) 최대 5개를 히어로 배경으로 순환시킨다. 후보가 없으면
  // 빈 배열 → HeroSpotlight가 기존 글로우 히어로로 폴백.
  const heroSlides = useMemo(() => {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const withImg = initialGames
      .filter(g => !g.release_date_approx && parseDateOnly(g.release_date) >= today && cardImages[g.id])
      .sort((a, b) => a.release_date.localeCompare(b.release_date));
    const headline = withImg.filter(g => g.category === 'concert_tour' || g.category === 'festival');
    const rest = withImg.filter(g => g.category !== 'concert_tour' && g.category !== 'festival');
    return [...headline, ...rest].slice(0, 5);
  }, [initialGames, cardImages, now]);

  return (
    <ServerNowProvider value={serverNow}>
    <div className={styles.home}>
      <header className={styles.exploreHead}>
        <div>
          <h1>{ui.heroTitle}</h1>
          <p>{ui.heroSubtitle}</p>
        </div>
          <motion.div
            className={styles.topRow}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <input
              type="search"
              placeholder={t.searchPlaceholder}
              value={filters.search}
              onChange={e => setFilters({ ...filters, search: e.target.value })}
              className={styles.topSearch}
              aria-label={t.searchPlaceholder}
            />
            <button
              type="button"
              ref={wishToggleRef}
              className={`${styles.wishToggle} ${wishlistOnly ? styles.wishToggleOn : ''}`}
              onClick={wishFilter.toggle}
              aria-pressed={wishlistOnly}
              aria-label={t.wishlistOnly}
              title={t.wishlistOnly}
            >
              <svg className={wishlistOnly ? 'ic ic-fill' : 'ic'} aria-hidden="true"><use href="#ic-star" /></svg>
              <span className={styles.wishToggleLabel}>{t.wishlist}</span>
            </button>
          </motion.div>
      </header>
      <div className={styles.layout}>
        <div className={styles.main}>


      {wishlistOnly && (
        <section className={styles.wishlistNotice} aria-label={wishlistCopy.active}>
          <div role="status">
            <h2>{emptyWishlist ? wishlistCopy.title : wishlistCopy.active}</h2>
            {emptyWishlist && <p>{wishlistCopy.description}</p>}
          </div>
          <button type="button" onClick={showAllEvents}>{wishlistCopy.reset}</button>
        </section>
      )}
      {/* 비어 있는 찜은 날짜를 바꿔도 해결되지 않으므로 전용 복귀 안내를 표시한다. */}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 }}
      >
      {emptyWishlist ? null : showList ? (
        <ListView
          query={filters.search}
          games={listGames}
          wishlist={wishlist}
          onPick={openModal}
          now={now}
          category={filters.category}
          onCategory={c => setFilters({ ...filters, category: c })}
        />
      ) : (
        <CalendarView
          cursor={calendarCursor}
          onCursorChange={setCalendarCursor}
          games={filteredGames}
          wishlist={wishlist}
          onPick={openModal}
          now={now}
          category={filters.category}
          onCategory={c => setFilters({ ...filters, category: c })}
        />
      )}
      </motion.div>

          {!showList && !emptyWishlist && <TicketingBoard games={filteredGames} now={now} onPick={openModal} />}
          {!showList && !emptyWishlist && <FollowNudge games={initialGames} />}
          {!showList && !emptyWishlist && (
            <HeroSpotlight
              slides={heroSlides}
              cardImages={cardImages}
              tickerItems={tickerItems}
              now={now}
              lang={lang}
              heroSubtitle={ui.heroSubtitle}
            />
          )}

          {!showList && !emptyWishlist && (
            <UpcomingStrip games={upcomingForStrip} cardImages={cardImages} now={now} onPick={openModal} />
          )}

          {!showList && !emptyWishlist && <LatestNews items={latestNews} />}

          <p className={styles.lastUpdated}>
            {t.lastUpdated}: {formatShortDate(lastUpdated.slice(0, 10))}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {openGame && <GameModal game={openGame} onClose={() => closeModal()} wishlist={wishlist} />}
      </AnimatePresence>
    </div>
    </ServerNowProvider>
  );
}
