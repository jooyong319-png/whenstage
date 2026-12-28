'use client';
import { Children, useState, type ReactNode } from 'react';
import type { Locale } from '@/lib/i18nLabels';

export function ArticleList({ children, lang, className }: {
  children: ReactNode; lang: Locale; className: string;
}) {
  const [limit, setLimit] = useState(12);
  const items = Children.toArray(children);
  return <>
    <ul className={className}>
      {items.map((item, index) => <li key={index} hidden={index >= limit}>{item}</li>)}
    </ul>
    {limit < items.length && <button className="browse-more" onClick={() => setLimit(limit + 12)}>
      {lang === 'ko' ? '더 보기' : lang === 'ja' ? 'もっと見る' : 'Show more'} · {limit} / {items.length}
    </button>}
  </>;
}
