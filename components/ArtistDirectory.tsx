'use client';
import { useState } from 'react';
import { UI, type Locale } from '@/lib/i18nLabels';
import { ArtistCard } from './ArtistCard';
import s from './ArtistDirectory.module.css';

type Artist = { aliases: string[]; name: string; slug: string; image: string | null; count: number; upcoming: number; color: string };
const copy = {
  ko: ['아티스트 검색', '예정 일정만', '검색 결과가 없어요.', '초기화', '더 보기', '개 일정'],
  ja: ['アーティスト検索', '予定あり', '該当なし', 'リセット', 'もっと見る', '件'],
  en: ['Search artists', 'Upcoming only', 'No matches', 'Reset', 'Show more', ' events'],
};
const normalize = (v: string) => v.normalize('NFKC').toLowerCase().replace(/[\s-]/g, '');
const batch = 24;

export function ArtistDirectory({ artists, lang }: { artists: Artist[]; lang: Locale }) {
  const [query, setQuery] = useState('');
  const [only, setOnly] = useState(false);
  const [limit, setLimit] = useState(batch);
  const [search, filter, empty, reset, more, unit] = copy[lang];
  const q = normalize(query);
  const matches = artists.filter(a => (!only || a.upcoming > 0) &&
    (normalize(a.name).includes(q) || normalize(a.slug).includes(q) || a.aliases.some(alias => normalize(alias).includes(q))));
  return (
    <>
      <div className={s.controls}>
        <input type="search" placeholder={search} aria-label={search} value={query}
          onChange={e => { setQuery(e.target.value); setLimit(batch); }} />
        <button type="button" aria-pressed={only} onClick={() => { setOnly(!only); setLimit(batch); }}>{filter}</button>
      </div>
      <p className={s.count} role="status">{matches.length} / {artists.length}</p>
      {!matches.length && <p>{empty} <button className="browse-more" onClick={() => {
        setOnly(false); setQuery(''); setLimit(batch);
      }}>{reset}</button></p>}
      <div className={s.grid}>
        {matches.map((a, i) => (
          <div key={a.slug} hidden={i >= limit}>
            <ArtistCard href={`/${lang}/artist/${encodeURIComponent(a.slug)}`}
              name={a.name} image={a.image} catColor={a.color} metaText={a.count + unit}
              upcomingLabel={a.upcoming ? a.upcoming + UI[lang].artistUpcomingCount : null} />
          </div>
        ))}
      </div>
      {matches.length > limit && <button className="browse-more" onClick={() => setLimit(limit + batch)}>
        {more} · {limit} / {matches.length}
      </button>}
    </>
  );
}
