import type { ReactNode } from 'react';
import { getAllGames } from '@/lib/games';
import { toCardGame, eventStatusOf, type Game } from '@/lib/types';
import { FeaturedCards } from './FeaturedCards';
import { type Locale } from '@/lib/i18nLabels';
import styles from './PageShell.module.css';

interface Props {
  children: ReactNode;
  lang?: Locale;
  // 페이지 맥락에 맞는 사이드바 콘텐츠(예: 같은 아티스트의 다른 일정, 관련 아티클) — 안 넘기면
  // 기본값인 카테고리별 추천 일정(FeaturedCards)을 그대로 보여준다.
  sidebar?: ReactNode;
  related?: Game[];
}

// 서브페이지(출시예정·카테고리·블로그·상세) 공용 2컬럼 셸 — 우측 레일에 카테고리별 카드 나열.
// 정적 생성이라 빌드 시각(KST) 기준 D-day(데이터 일일 갱신 시 재배포로 신선도 유지).
export async function PageShell({ children, lang, sidebar, related }: Props) {
  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // KST 'YYYY-MM-DD'
  // ⚠️ 클라이언트 컴포넌트에는 **카드가 쓰는 필드만** 넘긴다(lib/types.ts CardGame 주석).
  // 전체 Game을 넘기면 description·source_url 등 안 쓰는 필드까지 페이지마다 직렬화된다.
  const valid = (g: Game) => eventStatusOf(g) === 'scheduled' && !g.release_date_approx && g.release_date >= today;
  const matches = related?.filter(valid);
  const candidates = sidebar ? [] : matches?.length ? matches : (await getAllGames(lang)).filter(valid);
  const defaultSidebar = sidebar ?? <FeaturedCards games={candidates.map(toCardGame)} today={today} />;

  // AppShell이 이미 <main id="main">을 렌더하므로 여기선 중복 main을 만들지 않는다(landmark 중복
   // 방지). 우측 레일도 <aside>(complementary)로 두면 main 안에 중첩돼 랜드마크 경고 → div로.
  return (
    <div className={styles.layout}>
      <div className={styles.main}>{children}</div>
      <div className={styles.rightCol}>
        {!sidebar && candidates.length > 0 && <h2 className={styles.heading}>{lang === 'en' ? 'Coming up' : lang === 'ja' ? '注目の予定' : '다가오는 추천 일정'}</h2>}
        {defaultSidebar}
      </div>
    </div>
  );
}
