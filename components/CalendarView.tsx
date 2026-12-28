'use client';
import { useMemo, useState, useEffect, useRef, useId, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { Game, FilterKey } from '@/lib/types';
import { CATEGORY_META, eventStatusOf } from '@/lib/types';
import type { Category } from '@/lib/types';
import { CategoryFilterBar } from './CategoryFilterBar';
import { ScheduleCard, type ScheduleKind } from './ScheduleCard';
import { useLocale } from '@/hooks/useLocale';
import { CAL, CATEGORY_LABELS } from '@/lib/i18nLabels';
import { parseDateOnly } from '@/lib/utils';
import styles from './CalendarView.module.css';

// 🔴 같은 날 공연의 이름순 — localeCompare를 쓰면 안 된다. 실행 환경의 언어 설정을 따라서 서버(Vercel)와 브라우저의
// 순서가 달라지고, 그러면 하이드레이션이 깨져 홈 전체를 다시 그린다(운영 /ko·/ja에서 React #418·#425, 2026-11-04 실측.
// 로컬 dev에선 재현 안 됨). 단순 문자 코드 비교는 어디서나 같다. 화면에서 순서의 의미는 "항상 같은 순서"면 충분하다.
function compareName(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

interface Props {
  cursor: Date;
  onCursorChange: (d: Date) => void;
  games: Game[];
  wishlist: { has: (id: string) => boolean; toggle: (id: string) => void };
  onPick: (id: string) => void;
  now: Date;
  category: FilterKey | null;
  onCategory: (c: FilterKey | null) => void;
}

interface CalEntry { game: Game; kind: ScheduleKind; }

const LEGEND_CATS: Category[] = ['concert_tour', 'music_release', 'festival', 'fanmeeting'];

// 선예매/일반예매 datetime(ISO, 오프셋 포함)에서 달력 배치용 날짜만 추출 — 오프셋을 UTC로
// 환산하지 않고 문자열 앞 10자만 쓴다(작성된 그대로가 곧 그 공연 타임존 기준 로컬 날짜이므로).
function dateOnly(iso: string | null | undefined): string | null {
  return iso ? iso.slice(0, 10) : null;
}

interface Cell {
  date: Date;
  iso: string;
  inMonth: boolean;
  entries: CalEntry[];
  isToday: boolean;
}

function pad(n: number): string { return String(n).padStart(2, '0'); }
function toISO(d: Date): string { return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }

function buildCells(cursor: Date, games: Game[], now: Date): Cell[] {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const startWeekday = firstOfMonth.getDay();
  const start = new Date(year, month, 1 - startWeekday);
  const today = new Date(now); today.setHours(0,0,0,0);
  const byDate = new Map<string, CalEntry[]>();
  const addEntry = (date: string | null | undefined, game: Game, kind: ScheduleKind) => {
    if (!date) return;
    if (!byDate.has(date)) byDate.set(date, []);
    byDate.get(date)!.push({ game, kind });
  };
  for (const g of games) {
    addEntry(g.release_date, g, 'release');
    addEntry(dateOnly(g.presale_datetime), g, 'presale');
    addEntry(dateOnly(g.presale_end_datetime), g, 'presale_end');
    addEntry(dateOnly(g.general_sale_datetime), g, 'general_sale');
    addEntry(dateOnly(g.general_sale_end_datetime), g, 'general_sale_end');
  }
  // 예매(선예매/일반예매) 정보가 공연일 자체보다 더 중요하다는 실사용자 피드백 반영 —
  // 하루에 항목이 4개 넘어 점이 잘릴 때(+N 처리), 예매 관련 점이 먼저 잘리지 않도록
  // release보다 앞에 오게 정렬한다.
  const KIND_ORDER: Record<ScheduleKind, number> = {
    presale: 0, general_sale: 1, presale_end: 2, general_sale_end: 3, release: 4,
  };
  for (const list of byDate.values()) {
    list.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
  }
  const cells: Cell[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    d.setHours(0, 0, 0, 0);
    const iso = toISO(d);
    cells.push({
      date: d, iso,
      inMonth: d.getMonth() === month,
      entries: byDate.get(iso) ?? [],
      isToday: d.getTime() === today.getTime(),
    });
  }
  return cells;
}

export function CalendarView({ cursor, onCursorChange, games, wishlist: _wishlist, onPick, now, category, onCategory }: Props) {
  const lang = useLocale();
  const t = CAL[lang];
  const calendarId = useId();
  const [calendarExpanded, setCalendarExpanded] = useState(false);
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const scheduleId = useId();
  const calendarToggleLabel = lang === 'en'
    ? (calendarExpanded ? 'Hide calendar' : 'Choose a date')
    : lang === 'ja' ? (calendarExpanded ? 'カレンダーを閉じる' : '日付を選ぶ')
    : (calendarExpanded ? '달력 접기' : '날짜 선택 · 달력 보기');
  const cells = useMemo(() => buildCells(cursor, games, now), [cursor, games, now]);
  const monthLabel = new Intl.DateTimeFormat(
    lang === 'en' ? 'en-US' : lang === 'ja' ? 'ja-JP' : 'ko-KR',
    { year: 'numeric', month: 'long' }
  ).format(cursor);
  const [selectedISO, setSelectedISO] = useState<string>(() => toISO(now));
  // 직전 커서 연-월 — 실제 월 이동에만 선택을 그 달 1일로 리셋
  const prevYMRef = useRef<string | null>(null);

  // '오늘'이 바뀌면(첫 렌더는 빌드 시각 기준 → mount 후 실제 오늘) 선택도 따라간다.
  // 이게 없으면 같은 달 안에서는 빌드한 날이 계속 선택돼 있어, 방문자가 어제 일정을 본다.
  // 사용자가 직접 다른 날을 골라 뒀다면 건드리지 않는다.
  const prevNowISORef = useRef(toISO(now));
  useEffect(() => {
    const prev = prevNowISORef.current;
    const next = toISO(now);
    if (prev === next) return;
    prevNowISORef.current = next;
    setSelectedISO(sel => (sel === prev ? next : sel));
  }, [now]);

  // 달이 바뀌면 선택 해제 — 단 첫 실행과 '같은 월' 재갱신(Home mount의 이번 달 교체)은 유지
  useEffect(() => {
    const ym = `${cursor.getFullYear()}-${cursor.getMonth()}`;
    if (prevYMRef.current === null) { prevYMRef.current = ym; return; }
    if (prevYMRef.current !== ym) {
      prevYMRef.current = ym;
      const inMonth = now.getFullYear() === cursor.getFullYear() && now.getMonth() === cursor.getMonth();
      setSelectedISO(inMonth ? toISO(now) : toISO(new Date(cursor.getFullYear(), cursor.getMonth(), 1)));
    }
  }, [cursor, now]);

  // 월 전환 방향(슬라이드 애니메이션용)
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const prev = () => { setSlideDir('prev'); const d = new Date(cursor); d.setMonth(d.getMonth() - 1); onCursorChange(d); };
  const next = () => { setSlideDir('next'); const d = new Date(cursor); d.setMonth(d.getMonth() + 1); onCursorChange(d); };
  const today = () => { const d = new Date(); d.setDate(1); setSlideDir(d < cursor ? 'prev' : 'next'); onCursorChange(d); };

  // 좌우 스와이프로 이전/다음 달 이동(앱·모바일 제스처)
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    swipeRef.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = swipeRef.current;
    swipeRef.current = null;
    if (!s) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - s.x;
    const dy = p.clientY - s.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();
      else prev();
    }
  };

  // 모바일(캘린더 아래에 패널이 오는 1열 레이아웃)에서 날짜를 탭하면 그 날 일정 패널로 스크롤.
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollToPanelOnMobile = () => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  function onCellClick(cell: Cell) {
    setExpandedKey(null);
    if (!cell.inMonth) {
      // 인접월 셀: 그 달로 점프 + 그 날짜 선택
      onCursorChange(new Date(cell.date.getFullYear(), cell.date.getMonth(), 1));
      setSelectedISO(cell.iso);
    } else {
      setSelectedISO(cell.iso);
    }
    scrollToPanelOnMobile();
  }

  // 선택된 날짜의 출시·선예매·일반예매 항목
  const panelEntries = useMemo<CalEntry[]>(() => {
    const out: CalEntry[] = [];
    for (const g of games) {
      if (g.release_date === selectedISO) out.push({ game: g, kind: 'release' });
      if (dateOnly(g.presale_datetime) === selectedISO) out.push({ game: g, kind: 'presale' });
      if (dateOnly(g.presale_end_datetime) === selectedISO) out.push({ game: g, kind: 'presale_end' });
      if (dateOnly(g.general_sale_datetime) === selectedISO) out.push({ game: g, kind: 'general_sale' });
      if (dateOnly(g.general_sale_end_datetime) === selectedISO) out.push({ game: g, kind: 'general_sale_end' });
    }
    return out.sort((a, b) => compareName(a.game.name, b.game.name));
  }, [selectedISO, games]);

  // 선택 날짜와 중복되지 않는 다음 일정 최대 4개를 캘린더 아래 별도 영역에 표시.
  const upcomingPreview = useMemo<CalEntry[]>(() => {
    const todayISO = toISO(now);
    const shown = new Set(panelEntries.map(e => `${e.game.id}-${e.kind}`));
    type Dated = CalEntry & { date: string };
    const all: Dated[] = [];
    for (const g of games) {
      if (g.release_date_approx || eventStatusOf(g) !== 'scheduled') continue;
      if (g.release_date >= todayISO) all.push({ game: g, kind: 'release', date: g.release_date });
      const presaleD = dateOnly(g.presale_datetime);
      if (presaleD && presaleD >= todayISO) all.push({ game: g, kind: 'presale', date: presaleD });
      const gsD = dateOnly(g.general_sale_datetime);
      if (gsD && gsD >= todayISO) all.push({ game: g, kind: 'general_sale', date: gsD });
    }
    return all
      .filter(e => !shown.has(`${e.game.id}-${e.kind}`))
      .sort((a, b) => a.date.localeCompare(b.date) || compareName(a.game.name, b.game.name))
      .slice(0, 4);
  }, [games, now, panelEntries]);

  const expansionKey = selectedISO + ':' + category;
  const allEntriesVisible = expandedKey === expansionKey;
  const visibleEntries = allEntriesVisible ? panelEntries : panelEntries.slice(0, 4);
  const countLabel = lang === 'en' ? `${panelEntries.length} events`
    : lang === 'ja' ? `全${panelEntries.length}件` : `전체 ${panelEntries.length}개`;
  const moreLabel = lang === 'en' ? `Show ${panelEntries.length - 4} more`
    : lang === 'ja' ? `残り${panelEntries.length - 4}件を見る` : `나머지 ${panelEntries.length - 4}개 보기`;
  const lessLabel = lang === 'en' ? 'Show fewer' : lang === 'ja' ? '折りたたむ' : '접기';
  const isToday = selectedISO === toISO(now);
  const panelTitle = isToday
    ? (t ? t.todaySchedule : '오늘의 일정')
    : `${selectedISO} (${(t ? t.weekdays : ['일','월','화','수','목','금','토'])[parseDateOnly(selectedISO).getDay()]})`;

  const preview = upcomingPreview.length > 0 && (
    <div className={styles.nextUp}>
      <h3 className={styles.nextUpLabel}>{t ? t.nextSchedule : '다음 일정'}</h3>
      <div className={styles.upcomingGrid}>
        {upcomingPreview.map(({ game: g, kind }) => (
          <ScheduleCard key={`next-${g.id}-${kind}`} game={g} kind={kind} onPick={onPick} now={now} compact />
        ))}
      </div>
    </div>
  );

  return (
    <section className={styles.view}>
      <CategoryFilterBar category={category} onCategory={onCategory} className={styles.calCatBar} />

      <button type="button" className={styles.calendarToggle}
        aria-expanded={calendarExpanded} aria-controls={calendarId}
        onClick={() => setCalendarExpanded(value => !value)}>
        <span>{monthLabel}</span><span>{calendarToggleLabel} <span aria-hidden="true">{calendarExpanded ? '−' : '+'}</span></span>
      </button>
      <div className={styles.body}>
        <div id={calendarId} className={`${styles.calCol} ${!calendarExpanded ? styles.calColCollapsed : ''}`}>
          <header className={styles.header}>
            <button type="button" className={styles.navBtn} onClick={prev} aria-label={t ? t.prevMonth : '이전 달'}>‹</button>
            <h2 className={styles.label}>{monthLabel}</h2>
            <button type="button" className={styles.navBtn} onClick={next} aria-label={t ? t.nextMonth : '다음 달'}>›</button>
            <button type="button" className={styles.todayBtn} onClick={today}>{t ? t.goToToday : '오늘로'}</button>
          </header>

          <div
            className={`${styles.grid} ${slideDir === 'prev' ? styles.slidePrev : styles.slideNext}`}
            key={`${cursor.getFullYear()}-${cursor.getMonth()}`}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {(t ? t.weekdays : ['일','월','화','수','목','금','토']).map((d, i) => (<div key={d} className={`${styles.dayHead} ${i === 0 ? styles.sun : i === 6 ? styles.sat : ''}`.trim()}>{d}</div>))}
            {cells.map((cell, i) => {
              const has = cell.entries.length > 0;
              const dots = cell.entries.slice(0, 3);
              const overflow = cell.entries.length - 3;
              const isSelected = selectedISO === cell.iso;

              return (
                <div
                  key={i}
                  className={[
                    styles.cell,
                    !cell.inMonth ? styles.cellOther : '',
                    isSelected ? styles.cellSelected : '',
                  ].filter(Boolean).join(' ')}
                  onClick={() => onCellClick(cell)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onCellClick(cell);
                    }
                  }}
                  title={has ? cell.entries.map(e => {
                    const kindLabel =
                      e.kind === 'presale' ? t.presaleTag :
                      e.kind === 'presale_end' ? `${t.presaleTag} ${t.deadlineTag}` :
                      e.kind === 'general_sale' ? t.generalSaleTag :
                      e.kind === 'general_sale_end' ? `${t.generalSaleTag} ${t.deadlineTag}` :
                      CATEGORY_LABELS[lang][e.game.category];
                    return `${e.game.name} (${kindLabel})`;
                  }).join(', ') : undefined}
                >
                  <div className={`${styles.cellDate} ${cell.date.getDay() === 0 ? styles.sun : cell.date.getDay() === 6 ? styles.sat : ''}`.trim()}>
                    {isSelected && (
                      <motion.span
                        layoutId="cal-selected-day"
                        className={styles.cellSelectedRing}
                        transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                      />
                    )}
                    <span className={
                      isSelected ? styles.cellDateNumOnRing
                        : cell.isToday ? styles.cellDateNum
                        : styles.cellDateNumPlain
                    }>{cell.date.getDate()}</span>
                  </div>

                  {has && (
                    <div className={styles.cellDots}>
                      {dots.map((e, idx) => {
                        const isTicketing = e.kind !== 'release';
                        return (
                        <span
                          key={`${e.game.id}-${e.kind}-${idx}`}
                          className={isTicketing ? styles.cellDotTicket : styles.cellDot}
                          aria-hidden="true"
                          style={
                            isTicketing
                              ? { background: 'var(--accent-warm)', opacity: e.kind.endsWith('_end') ? 0.55 : 1 }
                              : { background: CATEGORY_META[e.game.category].color }
                          }
                        />
                        );
                      })}
                      {overflow > 0 && <span className={styles.cellDotMore}>+{overflow}</span>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {cells.every(c => c.entries.length === 0) && (
            <div className={styles.empty}>
              <div className={styles.emptyIcon} aria-hidden="true"><svg className="ic"><use href="#ic-calendar" /></svg></div>
              <p className={styles.emptyText}>{t ? t.noReleaseThisMonth : '이 달 출시 일정이 없어요.'}</p>
              <p className={styles.emptyHint}>{t ? t.swipeHint : '좌우로 밀거나 ‹ ›로 다른 달을 살펴보세요.'}</p>
            </div>
          )}

          <ul className={styles.legend}>
            {LEGEND_CATS.map(c => (
              <li key={c} className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: CATEGORY_META[c].color }} aria-hidden="true" />
                {CATEGORY_LABELS[lang][c]}
              </li>
            ))}
            <li className={styles.legendItem}>
              <span className={styles.legendDotTicket} style={{ background: 'var(--accent-warm)' }} aria-hidden="true" />
              {t.ticketingLegend}
            </li>
          </ul>
        </div>

        <div className={styles.sidePanel} ref={panelRef}>
          <div className={styles.panelHeading}><h3 className={styles.sidePanelTitle}>{panelTitle}</h3><span className={styles.entryCount}>{countLabel}</span></div>
          <div id={scheduleId}>
            <AnimatePresence mode="wait">
              {panelEntries.length === 0 ? (
                <motion.div
                  key={`empty-${selectedISO}`}
                  className={styles.dayEmptyWrap}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <p className={styles.dayEmpty}>{t ? t.noScheduleThisDate : '이 날짜엔 일정이 없어요.'}</p>
                </motion.div>
              ) : (
                <motion.div
                  key={`filled-${selectedISO}`}
                  className={styles.scheduleGrid}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  {visibleEntries.map(({ game: g, kind }) => (
                    <ScheduleCard key={`${g.id}-${kind}`} game={g} kind={kind} onPick={onPick} now={now} compact />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {panelEntries.length === 0 && preview}
          {panelEntries.length > 4 && (
            <button type="button" className={styles.showMore} aria-expanded={allEntriesVisible}
              aria-controls={scheduleId}
              onClick={() => {
                if (allEntriesVisible) panelRef.current?.scrollIntoView({ block: 'start' });
                setExpandedKey(allEntriesVisible ? null : expansionKey);
              }}>
              {allEntriesVisible ? lessLabel : moreLabel}
            </button>
          )}
        </div>
      </div>

      {panelEntries.length > 0 && preview}
    </section>
  );
}
