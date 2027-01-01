# WhenStage 데이터 점검 로그

| 로케일 | 마지막 점검 | 다음 순번 |
|---|---|---|
| ko | 2027-01-01 | |
| en | 2026-12-28 | ← |
| ja | 2026-12-30 | |

---

## 2027-01-01 · ko

로테이션상 ko가 가장 오래된 점검일(2026-12-25)이라 선택. 대상 창: 2026-11-02 ~ 2027-03-02(오늘 ±60일), 창 안 항목 140건(끝난 것 82 / 예정 58, music_release 제외). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2027-01-01). push 전 `validate-data.mjs` 통과("데이터 이상 없음"). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2027-01-01`.

**트랙 A (졸업 처리) — 16건**
- A-1/A-2 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime null) + A-4 description 과거형(새 사실 추가 없음): ko-parkjinyoung-wet-seoul-20261224(12/26 종료), ko-nflying-once-upon-a-snowball-seoul-20261224(12/26 종료), ko-theboyz-zeneration3-seoul-20261224(12/27 종료), ko-forestella-beyond-edge-of-light-goyang-20261224, ko-kwonjinah-this-winter-busan-20261225, ko-kimjungmin-jeongminihyeong-seoul-20261225, ko-parkseojin-my-name-is-seojin-god-seoul-20261225, ko-jangminho-hosijeol-hocance-seoul-20261225(12/27 종료), ko-kimyongbin-donghaeng-daegu-20261225(datetime만 잔존), ko-vos-2nd-reunion-gyeongsan-20261226, ko-baekhyunjin-health-seoul-20261226, ko-flare-u-where-ure-seoul-20261226, ko-2am-again-today-paju-20261226, ko-binyeseo-gift-seoul-20261227, ko-byeonwooseok-secret-library-encore-seoul-20261230, ko-mumyeongjeonseol-busan-encore-20261231
- 후속 일정 서술(박진영 도쿄 1/30~31, 포레스텔라 북미 투어, 박서진·장민호 투어 잔여 도시)은 아직 미래라 현재형 유지
- A-3: 창 안 끝난 항목에 approx=true 없음
- 의도적 제외(진행 중): ko-sungsikyung-year-end-concert-seoul-20261231(1/3까지)
- 11월 종료분 "이어진다/예정" 매치는 이미 과거형 처리된 투어 후속 서술이라 오탐

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순). 취소·연기 공지는 8건 모두 발견되지 않음
- ko-damien-rice-o-25th-anniversary-seoul-20270227 — NOL 26015096(검색 본문)·스포츠경향 12/29·코리아타임스 12/30: 2/27 19:00, 2/28 14:30·19:00 GS아트센터 유지. 변경 없음
- ko-youngtak-tak-show5-busan-20270116 — 머니투데이·톱스타뉴스 12/22(인천 공연 후): 1/16~17 벡스코 제1전시장 3홀 유지. 예매 시제·인천 공연 완료 반영
- ko-freyaskye-stars-align-seoul-20270220 — NOL 26013626(검색 본문)·스포츠경향: 2/20 19:00 명화라이브홀 유지. 예매 시제 교정, B-4로 `publisher` 라이브네이션코리아(보도자료 크레디트) 보강
- ko-epikhigh-2027-concert-seoul-20270122 — 스포츠경향 12/24·톱스타뉴스: 1/22~24 KSPO DOME 유지, 3회 전석 매진 후 12/28 추가 좌석 예매. "판매 중" → 매진·추가 좌석으로 정정, B-4로 `publisher` 아워즈, 쇼노트 보강
- ko-jx-core-encore-busan-20270101 — 톱스타뉴스·Weverse 공지: 1/1~3 벡스코 유지(오늘 첫 공연). 일반예매 시제 교정
- ko-mamamoo-4ward-finale-seoul-20270102 — iMBC·스포츠경향 12/01: 1/2~3 티켓링크 라이브 아레나 유지, 팬클럽 선예매에서 2회 전석 매진. 예매 시제·매진 반영
- ko-lapoem-symphony-seoul-20270102 — 스포츠경향 12/27·12/30·톱스타뉴스: 1/2 18:00·1/3 17:00 세종문화회관 대극장 유지. B-4로 `release_time` 18:00 보강, 공연 시각을 description에 반영, 예매 시제 교정
- ko-exo-kase-silent-city-fancon-seoul-20270109 — Weverse 추가 회차 공지(41359)·스페셜타임스: 1/8~10 화정체육관 3회 유지, 가격 일치. 일반예매 시제 교정
- B-3 링크: 22개 중 18개 curl 200. NOL 상품 3개(26015096·26016892·P0004954)와 인터파크 goods 26013626은 사용자 PC curl 403 — NOL 2개(26015096·26013626)는 검색 결과 본문에서 현재 내용 확인, 나머지도 지난 회차부터 같은 봇 차단 패턴이라 유지

**남은 것**: 트랙 A — 성시경(1/3까지)·JX(1/3)·스트레이 키즈(1/1~2)·마마무·라포엠 등 연초 공연은 다음 회차. 트랙 B 다음 순번: 12/07 묶음(슈퍼주니어-D&E 1/9, NCT WISH 1/14, 혁오 1/15, PLAVE 1/22, 무명전설 서울 2/20), 12/10 묶음(스트레이 키즈 1/1, 손태진 1/9·1/23, 장민호 대구 1/9)
**활동 기록 참고**: `artist-bios.json`의 `activity.events`가 이번에 고친 id를 참조하는 경우 없음
**리서처 참고(추가 안 함)**: 엔플라잉 2027년 첫 KSPO DOME 단독 공연 예고(스포츠경향 12/27, 날짜 미공개) / 히로미×가즈노리 구마가이 2027-05-15 GS아트센터 — ko 등재 여부 미확인

---

## 2026-12-30 · ja

로테이션상 ja가 가장 오래된 점검일(2026-12-23)이라 선택. 대상 창: 2026-10-31 ~ 2027-02-28(오늘 ±60일), 창 안 항목 167건(끝난 것 87 / 예정 80, music_release 제외). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-12-30). push 전 `validate-data.mjs` 통과("데이터 이상 없음"). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-30`.

**트랙 A (졸업 처리) — 9건**
- A-1/A-2 끝난 공연의 예매 필드 정리(§7대로 예매 URL·datetime → null, 플래그 false) + A-4 description 과거형: ja-illit-press-start-encore-lala-arena-20261223(12/27 종료), ja-scandal-best-xmas-2026-20261224, ja-narumiya-yumemiangya-yokohama-20261225, ja-ikon-fourever-tour-encore-yokohama-20261226(12/27 종료), ja-a-flood-of-circle-heartmark-ebisu-20261229
- A-4만(현재·미래형 잔존): ja-dj-krush-tokyohum-osaka-20261224, ja-kismyft2-dome-tour-osaka-20261225(12/26 종료), ja-miyamoto-hiroji-i-am-hero-fukuoka-20261225(12/26 종료), ja-dj-krush-tokyohum-tokyo-20261227
- 새 사실 추가 없음 — 개최 여부는 확인 안 했으므로 "予定されていた/告知されていた" 형태. なるみや의 "注目される"(평가 표현)는 "組まれていた"로 중립화. Kis-My-Ft2·宮本浩次의 후속 투어 일정 서술("続く")은 사실 서술이라 유지
- A-3: 창 안 끝난 항목에 approx=true 없음
- 의도적 제외(진행 중): ja-snowman-dome-tour-all-suite-sapporo-20261030(2027-01-07까지), ja-kuwata-keisuke-natsumatsuri-2026-add-20261216(12/31까지)
- Chevon·筋肉少女帯·MWAM 매치는 12/23 회차에 이미 과거형 처리 — 오탐

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없음 → 오래된 순). 취소·연기 공지는 8건 모두 발견되지 않음
- ja-ano-nyanoesai-20270228 — ぴあ 기사(517096): 2/28 豊洲PIT 16:00/17:00 유지, 출연 ano/Chevon/サバシスター 발표됨 → "ano and more... 후일 발표" 문구를 확정 출연진으로 정정, FC 선행 시제 교정
- ja-finn-wolfhard-common-side-effects-tokyo-20270209 — ローチケ·Metropolis: 2/9 O-EAST 19:00 유지. 일반발매 시제 교정, 대阪 2/8 予定枚数終了 반영. (선행 종료됐지만 `presale: true` 남아 있음 — 예정 공연이라 이번엔 플래그 유지)
- ja-blue-25th-anniversary-tokyo-20270119 — 유니버설 공식 뉴스(WebFetch)·Metropolis: 1/19·20 O-EAST 18:00/19:00 유지. 변경 없음
- ja-equal-love-tokyo-dome-20270119 — 공식 공지 인용 기사(bestcalendar·tinpanblog): 공연명 『全ては＝LOVE』 확정, 양일 16:00/18:00, 프리미엄 29,800/통상 13,000円, 一般先行 11/29 종료. `name`·`release_time` 18:00·description 갱신("개연 시각·가격 추후 발표" 해소)
- ja-asia-pop-girl-fest-2027-day1-20270122 — ローチケ 상품 페이지: 1/22 一般発売(先着) 발매 중. "チケット詳細は後日発表" → 발매 중으로 정정. 개연 시각·가격은 찾지 못함(확인 실패, `release_time` 비워 둠). 1/23분은 현 ローチケ 목록에 안 보이나 매진 여부 확인 불가 — 기재 안 함
- ja-megadeth-farewell-japan-tour-budokan-20270224 — ローチケ(WebFetch)·Metropolis: 2/24·25 武道館 유지, 24일분 추가 판매로 도쿄 양일 발매 중, 大阪 予定枚数終了. 일반발매 시제 교정 + 현 판매 상황 반영
- ja-notd-lonely-in-paradise-tokyo-20270225 / ja-notd-lonely-in-paradise-osaka-20270226 — Metropolis·livefans(ぴあ 판매 정보): 2/25 Zepp Shinjuku·2/26 BIGCAT 19:00 유지, 일반 발매 중. 변경 없음
- B-3 링크: 13개 중 10개 curl 200. universal-music.co.jp 뉴스·이미지 403(UA 변경 재시도도 403)이나 WebFetch로 본문 정상 확인 — 봇 차단으로 보고 유지. l-tike.com/megadeth-live/ curl 타임아웃 2회, WebFetch로 생존 확인 — 유지

**남은 것**: 트랙 A — Snow Man(1/7)·桑田佳祐(12/31) 및 12/30 이후 종료분은 다음 회차. Finn Wolfhard의 `presale: true` 잔존(선행 종료) 정리 검토. 트랙 B 다음 순번: 10/31 묶음(Number_i 나고야 1/9·후쿠오카 1/16), 11/07 묶음(Young K 2/13·スガシカオ 2/23), 11/11 묶음(Jon Cleary 2/24·25)
**활동 기록 참고**: `artist-bios.json`의 `activity.events`가 이번에 고친 id를 참조하는 경우 없음
**리서처 참고(추가 안 함)**: ＝LOVE「DOME LIVE in NAGOYA『全ては＝LOVE』」(2027-02-24·25 バンテリンドーム ナゴヤ, 16:00/18:00) — ja에 항목 없음

---

## 2026-12-28 · en

로테이션상 en이 가장 오래된 점검일(2026-12-21)이라 선택. 대상 창: 2026-10-29 ~ 2027-02-26(오늘 ±60일), 창 안 항목 156건(끝난 것 95 / 예정 61, music_release 제외). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-12-28). push 전 `validate-data.mjs` 통과("데이터 이상 없음"). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-28`.

**트랙 A (졸업 처리) — 5건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime null) + A-4 description 과거형(새 사실 추가 없음 — 개최 여부는 확인 안 했으므로 "was set to / were set to" 형태): en-jonas-brothers-prudential-center-20261221(12/22 종료), en-jy-park-wet-seoul-20261224(12/26 종료), en-n-flying-once-upon-a-snowball-seoul-20261224(12/26 종료), en-flare-u-where-ure-seoul-20261226(12/27 종료), en-the-boyz-zeneration-3-seoul-20261224(12/27 종료)
- A-3: 끝난 항목 중 approx=true 없음
- 11/14~12/19 종료 항목의 "scheduled to" 매치 11건은 이미 과거형("was/were scheduled to")이라 오탐 — 그대로 둠

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순 — 없음 3건 먼저). 취소·연기 공지는 8건 모두 발견되지 않음
- en-billy-strings-winter-2027-ryman-20270221 — Ryman 공식 이벤트 페이지·JamBase·TicketNews: 2/21 Ryman 유지. B-4로 `release_time` 19:30(ryman.com) 보강
- en-bryan-adams-roll-with-the-punches-perth-20270223 — RAC Arena 공식·Frontier Touring·Stereoboard: 2/23 RAC Arena 유지, 멜버른 3/7 추가 공연도 AXS에 있음(설명과 일치). 변경 없음. `release_time`은 RAC Arena 공식이 "TBC"라 비워 둠(JamBase 19:45는 미확정으로 판단)
- en-jake-bugg-alamo-tour-london-20270226 — NME·ents24·Stereoboard: 2/26 Union Chapel 유지. B-4로 `release_time` 18:30(ents24·viagogo) 보강, 앨범 "due in November 2026" → "released in November 2026" 시제 교정
- en-super-junior-83z-1983-fancon-busan-20270123 — Weverse 공지·Star News: 1/23 19:00·1/24 16:00 KBS부산홀, 가격 일치. 예매 시제 교정
- en-super-junior-de-destival-incheon-20270109 — NOL 26016656(검색 본문): 1/9 18:00·1/10 16:00 네이버 아레나 앳 인스파이어, VIP 19.8만/일반 16.8만 일치. 일반예매 시제 교정
- en-exo-kase-silent-city-fancon-seoul-20270109 — Weverse 추가 회차 공지·스페셜타임스: 1/8~10 화정체육관 3회 유지. 스페셜타임스 보도대로 홍콩이 추가돼 "eight" → "nine Asian stops" 정정
- en-nct-wish-into-the-wish-face-our-wish-seoul-20270115 — 톱스타뉴스·스페셜타임스: 1/14 추가 회차 포함 고척 3회 유지. 일반예매 시제 교정 + 추가 회차도 매진(스페셜타임스) 반영
- en-hyukoh-33-tour-seoul-20270116 — popga 공연 정보: 1/15 20:00·1/16 18:00·1/17 17:00 올림픽홀 일치. 변경 없음
- B-3 링크: 17개 중 14개 200. nol.yanolja.com/ticket/products/26016656 403·jambase 기사 403은 검색 결과 본문으로 생존 확인 — 봇 차단으로 보고 유지. tkglobal.melon.com 406은 UA·헤더를 바꿔 재시도해도 동일(본문 없는 WAF 응답) — 멜론 공식 글로벌 도메인이라 유지

**남은 것**: 트랙 B 다음 순번 — 12/07 묶음(Backstreet Boys NYE 12/31, 70000 Tons 1/14, David Byrne 맨체스터 1/15), 12/08 묶음(성시경 12/31, 마마무 1/2, 영탁 부산 1/16, PLAVE 1/22, Maroon 5 1/27). 트랙 A — 남은 대기 없음(12/28 이후 종료분은 다음 회차)
**활동 기록 참고**: `artist-bios.json`의 `activity.events`가 이번에 고친 id를 참조하는 경우 없음
**리서처 참고(추가 안 함)**: Jake Bugg Union Chapel 2/25 추가 공연(Stereoboard "Extra Date")은 별도 항목 없음 — 2/26 항목 설명의 "closes"·"ten-date"는 그대로 둠. 그 외 신규 미등록 공연 발견 없음

---

## 2026-12-25 · ko

로테이션상 ko가 가장 오래된 점검일(2026-12-18)이라 선택. 대상 창: 2026-10-26 ~ 2027-02-23(오늘 ±60일), 창 안 항목 142건(끝난 것 81 / 예정 61). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-12-25). push 전 `validate-data.mjs` 통과("데이터 이상 없음"). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-25`.

**트랙 A (졸업 처리) — 8건**
- A-1/A-2 예매 필드·플래그 정리(§7) + A-4 description 과거형(새 사실 추가 없음): ko-vos-2nd-reunion-cheonan-20261218, ko-kyuhyun-continue-seoul-20261218(12/20 종료), ko-day6-the-present-seoul-20261218(12/20 종료), ko-wavetoearth-seoul-20261219(12/18~20), ko-dynamicduo-once-in-a-while-daejeon-20261219, ko-penthouse-neon-garden-seoul-20261219, ko-byunjinsub-time-machine-seoul-encore-20261219, ko-bulnabang-monster-farm-seoul-20261223
- A-3: 창 안에 approx=true 없음
- 의도적 제외(진행 중): 박진영 WET(12/26까지), 엔플라잉(12/26까지), 더보이즈(12/27까지), 포레스텔라 고양(오늘 12/25 2회차)
- 11월 종료분(권진아 SAVE ME·진영·장우영 등)의 "이어진다"는 투어 후속 일정 서술이라 그대로 둠

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순). 취소·연기 공지는 8건 모두 발견되지 않음
- ko-jeffbernat-luv-language-tour-seoul-20270218 — 예스24 61043·슬리스트 기사 생존, 변경 공지 없음. 티켓 오픈(11/10) 시제 교정
- ko-forestella-beyond-edge-of-light-daejeon-20270103 — 공식 팬카페·팬 커뮤니티에 대전 공연 변경 공지 없음. 내용 변경 없음. `release_time`·예매처는 찾지 못함(확인 실패)
- ko-simondominic-simon-says-seoul-20270109 — NOL 26015319: 1/9 18:00·1/10 17:00, 스탠딩 12.1만/지정 13.2만 일치. 티켓 오픈 시제 교정, `general_sale_url`을 구 인터파크 goods URL(봇 403)에서 NOL 상품 페이지로 교체
- ko-kimjungmin-jeongminihyeong-seoul-20261225 — NOL 26014375: 12/25 14:00 성암아트홀 R석 11만원 일치. 변경 없음
- ko-vos-2nd-reunion-gyeongsan-20261226 — NOL 26014299: 12/26 18:00 일치(페이지 본문 연도 "2025" 오기는 예매처 쪽 오타). 변경 없음
- ko-humpback-hello-anew-seoul-20270123 — 예스24 60207·공연 정보 사이트: 1/23 18:00 전석 13.2만원 일치. 변경 없음
- ko-superjunior-83z-1983-fancon-busan-20270123 — 멜론 13260 공지: 1/23 19:00·1/24 16:00 KBS부산홀 일치. 일반예매 시제 교정, 가격(1983석 15.4만/일반석 13.2만)·회차당 2매·7세 이상 보강
- ko-flare-u-where-ure-seoul-20261226 — 톱스타뉴스(12월 싱글즈 화보 기사): 12/26~27 장충체육관 예정대로. 예매 시제 교정
- B-3 링크: source/image/예매 URL 18개 중 15개 200. NOL 상품 2개(26014375·26014299)와 인터파크 goods 26015319는 사용자 PC curl에서 403 — 앞의 둘은 검색 결과 본문에서 오늘자 내용이 확인돼 봇 차단으로 보고 유지, 인터파크는 NOL로 교체

**남은 것**: 트랙 A — 박진영·엔플라잉·더보이즈·포레스텔라 고양 등 크리스마스 주 공연은 다음 회차. 트랙 B 다음 순번: 11/30 묶음(성시경 연말 12/31, 영탁 부산 1/16, 프레야 스카이 2/20), 12/4 묶음(백현진 12/26, 에픽하이 1/22)
**활동 기록 참고**: `artist-bios.json`의 `activity.events`가 이번에 고친 id를 참조하는 경우 없음
**리서처 참고(추가 안 함)**: 신규 미등록 공연은 따로 확인하지 않음

---

## 2026-12-23 · ja

로테이션상 ja가 가장 오래된 점검일(2026-12-16)이라 선택. 대상 창: 2026-10-24 ~ 2027-02-21(오늘 ±60일), 창 안 항목 163건(끝난 것 90 / 예정 73). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-12-23). push 전 `validate-data.mjs` 통과("데이터 이상 없음"). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-23`.

**트랙 A (졸업 처리) — 12건**
- A-1/A-2 끝난 공연의 예매 필드 정리(§7대로 남아 있던 예매 URL·datetime → null, 플래그 false) + A-4 description 과거형(새 사실 추가 없음 — 개최 여부는 확인 안 했으므로 "予定していた/告知されていた" 형태): ja-jo0ji-ikari-tour-2026-20261101(12/19 투어 종료), ja-yonezu-kenshi-ghost-2026-20261106(12/17 종료), ja-a-perfect-circle-puscifer-osaka-20261217, ja-mega-shinnosuke-oneman-2026-20261218, ja-city-garden-machida-20261219, ja-murasaki-50th-anniversary-20261219, ja-txt-steal-the-wind-fukuoka-20261219(12/20 종료), ja-le-sserafim-pureflow-kyocera-dome-20261219(12/20 종료), ja-chevon-sanshasanyou-budokan-20261220(12/21 종료), ja-kinniku-shojo-tai-2026-live-final-20261220, ja-mwam-firestarter-tour-osaka-20261221(12/22 종료)
- A-4만: ja-martha-argerich-chopin-and-his-asia-20261201("世界初演される/共演する/組まれている" 현재형 잔존)
- 참고: 오늘 JA 리서처가 위 항목 다수의 플래그만 false로 내리고 URL·일시·현재형 설명은 남겨 둔 상태였음
- A-3: 창 안에 approx=true 없음
- 의도적 제외(투어 진행 중): ja-snowman-dome-tour-all-suite-sapporo-20261030(2027-01-07까지), ja-kuwata-keisuke-natsumatsuri-2026-add-20261216(12/31까지)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 것 → 오래된 순). 취소·연기 공지는 8건 모두 발견되지 않음
- ja-sakanaction-toumei-lala-arena-20270220 — 공식 FAQ·ぴあ·livefans: 2/20 18:00 ららアリーナ 외 2/21·23·27·28 유지. 변경 없음
- ja-kismyft2-dome-tour-tokyo-20270221 — 공연 정보 사이트·리세일 목록: 2/21 17:00·2/22 18:00·2/23 17:00 東京ドーム 유지. 변경 없음
- Bruno Mars 6건 — LIVE NATION H.I.P. 공식 페이지(DJ Pee .Wee 추가로 전 일정 개연 시각 변경 반영됨): 중지·연기 없음
  - ja-bruno-mars-romantic-tour-nagoya-20270104 — `release_time` 18:00 보강, "5日は残りわずか" → 양일 SOLD OUT으로 정정
  - ja-bruno-mars-romantic-tour-sapporo-20270110 — `release_time` 16:00 보강(양일 残りわずか 일치)
  - ja-bruno-mars-romantic-tour-saitama-20270115 — "15日は残りわずか" → 양일 SOLD OUT으로 정정(17:30 일치)
  - ja-bruno-mars-romantic-tour-osaka-20270119 — `release_time` 18:30 보강(완売 일치)
  - ja-bruno-mars-romantic-tour-fukuoka-20270123 — "24日は残りわずか" → 양일 SOLD OUT으로 정정(17:00 일치)
  - ja-bruno-mars-romantic-tour-tokyo-20270127 — `release_time` 18:00 보강(완売 일치)
- B-3 링크: source/image/예매 URL 6개(중복 제외) curl 전부 200

**남은 것**: 트랙 A — Snow Man(1/7)·桑田佳祐(12/31) 종료 후 처리, 12/23 이후 종료 공연은 다음 회차. 트랙 B 다음 순번: ja-maroon-5-tokyo-dome-20270130(10/17), ja-finn-wolfhard-common-side-effects-tokyo-20270209(10/21), 10/24 묶음(BLUE 25th·=LOVE 도쿄돔·ASIA POP GIRL FEST), 10/31 묶음(ILLIT 앙코르·Number_i 나고야/후쿠오카)
**활동 기록 참고**: `artist-bios.json`의 `activity.events`가 ja-yonezu-kenshi-ghost-2026-20261106(米津玄師)을 참조 — 이번에 예매 필드 정리·설명 시제만 변경(날짜·장소·회차 변경 없음)
**리서처 참고(추가 안 함)**: サカナクション 돔 공연 『SAKANAQUARIUM "二十"』(2027-05-22 삿포로돔, 5/29·30 교세라돔, 6/12·13 도쿄돔, ぴあ 기사) — ja에 항목 없음

---

## 2026-12-21 · en

로테이션상 en이 가장 오래된 점검일(2026-12-14)이라 선택. 대상 창: 2026-10-22 ~ 2027-02-19(오늘 ±60일), 창 안 항목 174건(끝난 것 120 / 예정 54). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-12-21). push 전 `validate-data.mjs` 통과("데이터 이상 없음"). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-21`.

**트랙 A (졸업 처리) — 11건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime null) + A-4 description 과거형(새 사실 추가 없음 — 공연 개최 여부는 확인 안 했으므로 "were scheduled to / was set to" 형태): en-the-darkness-brighton-20261215, en-syd-beard-tour-los-angeles-20261216, en-the-darkness-london-20261216, en-lord-huron-broken-bottle-brooklyn-20261218(12/19 종료), en-amorphis-insomnium-new-york-20261219, en-jonas-brothers-burning-up-all-over-again-belmont-park-20261219(이번엔 `updated_at` 갱신됨, 설명 복사 경고도 사라짐), en-trans-siberian-orchestra-pittsburgh-20261219, en-trans-siberian-orchestra-philadelphia-20261220, en-kyuhyun-continue-asia-tour-seoul-20261218(12/20 종료), en-day6-the-present-seoul-20261218(12/20 종료)
- A-4만: en-wave-to-earth-the-pieces-tour-seoul-20261218(12/20 종료, 예매 필드는 이미 정리돼 있었음)
- A-3: 끝난 항목 중 approx=true 없음. 11/12~12/13 종료 항목의 "scheduled to" 매치는 이미 과거형("were scheduled to")이라 오탐

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순 — 없음 3건 먼저). 취소·연기 공지는 8건 모두 발견되지 않음
- en-ride-here-and-now-london-20270213 — Official Charts·Stereoboard·ents24: 2/13 O2 Academy Brixton 19:00 유지. 변경 없음
- en-basement-wired-tour-london-20270218 — NME·Live Nation·Distorted Sound: 2/18 Roundhouse 유지. 변경 없음(`release_time` 확인 못 함)
- en-billy-strings-winter-2027-nashville-20270219 — JamBase·Ryman·SeatGeek: 2/19·20 Bridgestone Arena, 2/21 Ryman 유지. B-4로 `release_time` 19:30(SeatGeek) 보강
- en-epik-high-2027-concert-seoul-20270122 — iMBC·TV리포트·Herald: 1/22 20:00·1/23·1/24 KSPO DOME 유지. B-4로 `publisher` "OURS, Shownote"(Herald: 소속사 Ours·제작 Shownote) 보강
- en-hanroro-question-mark-incheon-20270102 — NOL 26015537·iMBC: 1/2 18:00·1/3 17:00 유지(공연장은 '네이버 아레나 앳 인스파이어'로 개칭 보도). 티켓 오픈 시제 교정
- en-simon-dominic-simon-says-seoul-20270109 — NOL 26015319(검색 본문): 1/9 18:00·1/10 17:00, 가격 일치. 변경 없음
- en-touched-highlight-v-seoul-20270123 — NOL 26016043·스포츠경향·톱스타뉴스: 1/23 18:00·1/24 17:00 유지. 티켓 오픈 시제 교정(멜론+NOL). 참고: 보컬 윤민 입원으로 히어로 락 페스티벌 출연은 취소됐으나 HIGHLIGHT V는 개최 예정으로 보도됨 — 다음 회차 재확인 권장
- en-jeff-bernat-luv-language-tour-seoul-20270218 — 한국 쪽 신규 공지는 못 찾았으나 타이베이 2/16(marie claire TW)·도쿄 2/19(Kyodo 보도자료)가 "타이베이와 도쿄 사이 서울" 설명과 일치, 취소 공지 없음. 티켓 오픈 시제 교정
- B-3 링크: 20개 중 17개 200. jambase 403·NOL 26015319 403은 검색 결과 본문으로 생존 확인 — 봇 차단으로 보고 유지. ticket.yes24.com/Perf/61043은 200이지만 본문이 "비정상적인 접근" 차단 페이지(IP 제한) — 링크 자체는 유효로 보고 유지

**남은 것**: 트랙 B 다음 순번 — en-super-junior-83z-1983-fancon-busan-20270123(11/24), en-super-junior-de-destival-incheon-20270109(12/01), 12/04 묶음(EXO-KAI·NCT WISH·HYUKOH), 12/07 묶음(Backstreet Boys NYE, 70000 Tons, David Byrne 맨체스터). 트랙 A — 이번 주 종료 공연(12/21~)은 다음 회차
**리서처 참고(추가 안 함)**: Billy Strings 2/20 Bridgestone·2/21 Ryman 공연은 별도 항목 없음(2/19 항목 설명에만 언급) — 필요 시 리서처가 판단. 그 외 신규 미등록 공연 발견 없음

---

## 2026-12-18 · ko

로테이션상 ko가 가장 오래된 점검일(2026-12-11)이라 선택. 대상 창: 2026-10-19 ~ 2027-02-16(오늘 ±60일), 창 안 항목 141건(끝난 것 80 / 예정 61). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-12-18). push 전 `validate-data.mjs` 통과. 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-18`.

**트랙 A (졸업 처리) — 12건**
- A-1/A-2/A-4 끝난 공연(12/11~12/16)의 예매 필드·플래그 정리(§7) + description 과거형(새 사실 추가 없음): ko-leeseungyoon-zero-goyang-20261211(12/13 종료), ko-domi-jdbeck-who-asked-seoul-20261212, ko-leeseungchul-the-voice-incheon-20261212, ko-kwonjinah-this-winter-daegu-20261212(12/13 종료), ko-dynamicduo-once-in-a-while-busan-20261212, ko-mulasakiima-purple-shelter-seoul-20261212, ko-davichi-in-our-scenes-seoul-20261212(12/13 종료), ko-the-greatest-sohyang-kimkitae-goyang-20261212, ko-johangjo-saenggak-goyang-20261212, ko-kimjanghoon-dasinalda-goyang-20261213, ko-yuhki-kuramoto-peacefully-gimhae-20261215("이듬날" 오타도 교정), ko-yuhki-kuramoto-peacefully-daegu-20261216
- A-3: 창 안에 approx=true 없음

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순). 취소·연기 공지는 8건 모두 발견되지 않음
- ko-2am-again-today-paju-20261226 — **공연장 소재지 오류 정정**: "경기 파주" → "서울 강북구"(NOL 공연장 주소: 강북구 도봉로76가길 55). 예스24 61207에서 12/26 18:00·12/27 17:00 일치. `general_sale_url`·`image_url`·가격 보강. id의 `paju`는 URL이라 그대로 둠
- ko-penthouse-neon-garden-seoul-20261219 — 예스24 59886: 12/19 19:00 일치. **"5인조" → "6인조" 정정**(ぴあ 기사에 멤버 6명 명기), 지난 배송 안내를 현장 수령으로 교체
- ko-forestella-beyond-edge-of-light-goyang-20261224 — 예스24 61127: 12/24 19:30·12/25 18:00. `release_time`·일반 예매(11/16 20:00)·예매 URL·포스터·가격 보강, 12/14 A석 추가 오픈(공식 팬카페) 반영
- ko-dynamicduo-once-in-a-while-daejeon-20261219 — NOL 26013730: 12/19 일치. `release_time` 18:00·가격 보강
- ko-kwonjinah-this-winter-busan-20261225 — NOL 26013067·스포츠경향(12/14): 12/25 18:00·12/26 17:00. `release_time`·가격 보강
- ko-touched-highlight-v-seoul-20270123 — 멜론 13211·NOL 26016043: 1/23 18:00·1/24 17:00 일치. 티켓 오픈 시제 교정, `general_sale_url`을 멜론 오픈 공지에서 NOL 상품 페이지로 교체
- ko-parkseojin-my-name-is-seojin-god-seoul-20261225 — 티켓링크 추천 목록·톱스타뉴스: 12/25~26 일치. 내용 변경 없음. 티켓링크 상품 URL은 찾지 못해 `general_sale_url` 비워 둠(확인 실패)
- ko-kenshi-yonezu-ghost-world-tour-incheon-20270114 — NOL 26015024: 1/14 19:30, 1/16·17 19:00 일치. 내용 변경 없음
- B-3 링크: 기존 source/image/예매 URL 16개 중 13개와 새로 넣은 예스24 페이지·포스터 4개는 200. NOL 상품 3개(26013730·26013067·26015024)는 사용자 PC curl에서 403 — 앞의 둘은 검색 결과 본문, 26013730·26015024는 웹 조회로 내용이 확인돼 봇 차단으로 보고 유지. 새로 넣은 NOL 26016043은 검색 결과 본문으로만 확인

**남은 것**: 트랙 A — 규현(12/20)·VOS 천안(12/18) 등 이번 주 종료 공연은 다음 회차. 트랙 B 다음 순번: ko-forestella-beyond-edge-of-light-daejeon-20270103(11/19), 그 다음 11/23 묶음(ko-kyuhyun-continue-seoul-20261218, ko-simondominic-simon-says-seoul-20270109), 11/25 묶음(VOS 경산, 김정민, Hump Back)
**활동 기록 참고**: `artist-bios.json`의 `activity.events`가 이번에 고친 id를 참조하는 경우 없음
**운영자 참고(수정 권한 밖)**: 블로그 `christmas-week-concerts-202612.ko.md`(20행)와 `japanese-artists-korea-tours-2026-winter.ko.md`에 펜트하우스가 "5인조"로 적혀 있음 → 6인조가 맞음
**리서처 참고(추가 안 함)**: 신규 미등록 공연은 따로 확인하지 않음

---

## 2026-12-16 · ja

로테이션상 ja가 가장 오래된 점검일(2026-12-09)이라 선택. 대상 창: 2026-10-17 ~ 2027-02-14(오늘 ±60일), 창 안 항목 157건(시작일 기준 지난 것 83 / 예정 74). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정. push 전 `validate-data.mjs` 통과. 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-16`.

**트랙 A (졸업 처리) — 11건**
- 예매 필드·플래그 정리(§7) + description 과거형(새 사실 추가 없음 — "予定されていた/告知されていた/案内されていた"): ja-endrecheri-billboard-live-tour-2026-tokyo-20261130, ja-number-i-no3-osaka-20261202, ja-mwam-firestarter-tour-tokyo-20261209(12/10 종료), ja-number-i-no3-tokyo-20261209(12/10 종료), ja-fkj-tyber-tour-tokyo-20261210, ja-kid-fresino-still-water-tokyo-20261210, ja-kid-fresino-still-water-osaka-20261214, ja-harada-tomoyo-lultimo-anno-26-20261211(12/12 종료), ja-mei-ehara-domino-tokyo-20261211, ja-six60-right-here-right-now-tokyo-20261214, ja-a-perfect-circle-puscifer-tokyo-20261215
- A-3: 창 안에 approx=true 없음
- 의도적 제외(투어 진행 중): ja-jo0ji-ikari-tour-2026-20261101(12/19까지), ja-yonezu-kenshi-ghost-2026-20261106(12/17까지), ja-snowman-dome-tour-all-suite-sapporo-20261030(2027-01-07까지)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 것 → 오래된 순). 취소·연기 공지는 8건 모두 발견되지 않음
- ja-yoshii-kazuya-tour-2027-20270209 — 공식 투어 페이지·ぴあ: 2/9 유지. 당초 7공연 전부 매진, 3/3 KT Zepp Yokohama 추가 공연(일반판매 2027-02-05 18:00). 남아 있던 `presale=true`·URL 해제, `release_time` 19:00 보강
- ja-wasuta-last-live-20270214 — 공식 공지: 정식 공연명 확정 → `name` 갱신, 개장16:00/개연17:00, 15,000엔, 오피셜 선행(추첨) 12/12 15:00~12/20 23:59 → `presale=true`+일시·URL 보강
- ja-kismyft2-dome-tour-osaka-20261225 — 교세라돔 공식 일정: 12/25 18:00·12/26 15:00 일치. 내용 변경 없음(`updated_at`만)
- ja-befirst-5th-dome-tour-tokyo-20270111 — 공식 특설: 1/11·12 유지, `release_time` 17:00 보강. "3도시 6공연·상세 추후 발표" → 5도시 10공연(오사카·아이치 추가)·요금·선행 종료로 정정
- ja-befirst-5th-dome-tour-fukuoka-20270213 — 공식 특설: 2/13·14 유지, `release_time` 17:00 보강. "제2도시" → 3번째 도시로 정정, 로치케 선행(12/12~15) 반영
- ja-da-ice-day-dome-phase-tokyo-20270204 — 공식·e+: 2/4 18:00 일치. 당초 전 좌석 매진, 注釈付き指定席 선착 접수 중(e+ 마감 2027-01-07 23:59) → `presale=true`+일시·URL 보강(시작 시각은 공식 21:00 / e+ 20:00로 달라 공식 채택)
- ja-da-ice-day-dome-phase-osaka-20270213 — 공식·e+: 2/13 17:00·2/14 15:00 일치. 선착 접수 중(e+ 10/31 12:00~2027-01-04 23:59) → `presale=true`+일시·URL 보강
- ja-ayumu-imazu-live-2027-budokan-20270131 — 공식: 1/31 18:00 유지. SOLD OUT, 일반판매 예정 없음 → `presale_url` null, description 반영
- B-3 링크: 기존 source/예매 URL 7개 curl 전부 200(`image_url`은 8건 모두 null). 새로 넣은 eplus.jp/daice27 200. **l-tike.com 와스타 접수 URL은 curl 무응답(000)으로 직접 확인 실패** — l-tike 다른 페이지도 같은 증상이라 봇 차단으로 추정, 공식 공지에 실린 URL이라 그대로 등록

**남은 것**: 트랙 A — yonezu(12/17)·jo0ji(12/19)·Snow Man(1/7) 종료 후 처리. 트랙 B 다음 순번: 10/14 묶음 ja-bruno-mars-romantic-tour 6건(나고야 1/4 ~ 도쿄 1/27), 그 다음 10/17 묶음(lemon-twigs, maroon-5 도쿄돔)
**리서처 참고(추가 안 함)**: ① BE:FIRST 돔투어 추가 공연 — 교세라돔 오사카 2027-01-16·17, 반테린돔 나고야 2027-04-03·04가 ja에 별도 항목 없음 ② 吉井和哉 추가 공연 3/3 KT Zepp Yokohama — 현재 투어 항목 설명에만 반영 ③ Ayumu Imazu LIVE HALL TOUR 2027(7/23 삿포로~9/20 도쿄국제포럼, ぴあ 기사) — 등록 여부 미확인

---

## 2026-12-14 · en

로테이션상 en이 가장 오래된 점검일(2026-12-07)이라 선택. 대상 창: 2026-10-15 ~ 2027-02-12(오늘 ±60일), 창 안 항목 181건. 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-12-14). push 전 `validate-data.mjs` 통과(기존 Jonas Brothers 설명 복사 묶음 경고만). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목은 `updated_at=2026-12-14`(예외: Jonas Brothers 덴버 — 설명 복사 묶음이라 미갱신).

**트랙 A (졸업 처리) — 10건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null) + description 과거형(새 사실 추가 없음 — "were scheduled to / were billed as"): en-yo-la-tengo-hanukkah-new-york-20261204(12/11 레지던시 종료 — 지난 회차 이월분), en-slowdive-live-2026-seoul-20261208, en-the-darkness-glasgow-20261208, en-jonas-brothers-burning-up-all-over-again-denver-20261209(`updated_at` 미갱신), en-the-darkness-leeds-20261209, en-the-darkness-manchester-20261211, en-davichi-in-our-scenes-seoul-20261212(12/13 종료), en-domi-jd-beck-who-asked-seoul-20261212, en-the-darkness-birmingham-20261212, en-the-darkness-cardiff-20261213("tickets on general sale now" 구절은 시효가 지나 삭제)
- A-3: 끝난 항목 중 approx=true 없음. en-nexz의 "will" 매치는 "will-call"(오탐)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순. Jonas Brothers 벨몬트파크·프루덴셜은 설명 복사 묶음으로 `updated_at`을 못 찍어 건너뜀 — 지난 회차 확인으로 갈음)
- en-eagles-sphere-residency-las-vegas-20270115 — UCR·JamBase·News3LV: 1/15·16·22·23 Sphere 유지. **10/20에 1/8·9 추가 발표(총 74회)** → 설명의 "seventy-two shows"를 74회·1/8·9 추가로 정정. 끝난 선예매 `presale=false`
- en-john-mulaney-takes-manhattan-msg-20270115 — Live Nation·Playbill: 1/15 MSG 피날레 유지. 변경 없음
- en-aespa-synk-complaexity-london-20270116 — Weverse 공지·Live Nation UK: 1/16 The O2 유지. B-4로 `release_time` 20:00(Weverse 공지 "8PM local") 보강
- en-system-of-a-down-faith-no-more-sydney-20270122 — Ticketek 투어 페이지·Accor Stadium: 1/22 유지, 취소 공지 없음. 변경 없음
- en-david-byrnes-night-london-20270123 — ents24·Discotech: 1/23 Troxy 유지. B-4로 `release_time` 18:00(ents24) 보강
- en-simple-minds-sacrosanct-20270129 — HMV·mxdwn·SDE: 1/29 BMG 발매 유지. 변경 없음
- en-dinosaur-jr-there-near-brooklyn-20270211 — mxdwn·JamBase: 2/11 Brooklyn Steel 20:00 유지. B-4로 `release_time` 20:00 보강
- en-wave-to-earth-the-pieces-tour-seoul-20261218 — NOL 상품 26012666: 2026.12.18~20 유지. 변경 없음
- B-3 링크: 12개 중 fox5vegas·pollstar·wikimedia 이미지·billboard·nme·universe·simpleminds·consequence·ticketmaster.com 200. allkpop 403, axs 403, theo2 406 — 지난 회차와 같은 봇 차단 패턴이고 같은 공연을 다루는 다른 페이지(검색결과)로 생존 확인해 그대로 둠. (헤더를 바꾼 재확인 curl은 자동 안전 검사로 막혀 실행 안 함)

**남은 것**: 트랙 B 다음 순번 — 9/29 이후 묶음(en-fujii-kaze-prema-world-tour-seoul-20270109, en-trans-siberian-orchestra-pittsburgh/philadelphia, en-amorphis-insomnium-new-york, en-lord-huron 3건, en-epik-high-2027 등). 트랙 A — 이번 주 종료 공연(The Darkness 브라이턴 12/15·런던 12/16, syd 12/16 등)
**운영자/리서처 참고(추가 안 함)**: ① Eagles Sphere 2027 1/8·9 공연이 별도 항목 없이 1/15 항목 설명에만 언급됨 — 필요 시 리서처가 판단 ② Jonas Brothers 설명 복사 묶음 때문에 Auditor가 덴버·벨몬트파크·프루덴셜 `updated_at`을 계속 못 찍음(반복) ③ 그 외 신규 미등록 공연 발견 없음

---

## 2026-12-11 · ko

로테이션상 ko가 가장 오래된 점검일(2026-12-04)이라 선택. 대상 창: 2026-10-12 ~ 2027-02-09(오늘 ±60일), 창 안 항목 139건(끝난 것 79 / 예정 60). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-12-11). push 전 `validate-data.mjs` 통과(en Jonas Brothers 설명 복사 묶음 경고만). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-11`.

**트랙 A (졸업 처리) — 10건**
- A-1/A-2 끝난 공연(12/5~12/8)의 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 필드 null) + description 시제 교정(새 사실 추가 없음 — 진행 단정 대신 "일정을 잡았다/안내됐다/소개됐다"): ko-kanaboon-critical-hit-parade-seoul-20261205, ko-khalid-always-summer-somewhere-goyang-20261205, ko-yuuri-live-2026-seoul-20261205(12/6 종료), ko-mumyeongjeonseol-incheon-20261205, ko-kimjanghoon-dasinalda-seoul-20261205(12/6 종료 — 고양 12/13 항목은 별도·미변경), ko-rain-the-smoke-seoul-20261205(12/6 종료), ko-and2ble-winter-inside-fancon-seoul-20261205, ko-zazenboys-matsuri-session-seoul-20261206, ko-namjin-60th-chilgok-20261206, ko-slowdive-live-2026-seoul-20261208
- A-3: 끝난 항목 중 approx=true 없음
- 확인 후 손대지 않음: triples·lisa·riize(music_release)·bol4의 "예정" 매치는 과거 맥락 — 지난 회차 판단과 동일

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순)
- ko-parkjinyoung-wet-seoul-20261224 — NOL 26014222 '2026 박진영 콘서트 〈WET〉' 2026.12.24~26 일치, 취소 공지 없음. 변경 없음
- ko-hanroro-question-mark-incheon-20270102 — 멜론 오픈공지 13130: 1/2(토) 6PM·1/3(일) 5PM 일치. 티켓 오픈 문장 시제 교정
- ko-fujiikaze-prema-world-tour-seoul-20270109 — 멜론 상품 213396 2027.01.09 일치, 취소·연기 공지 없음. 변경 없음
- ko-maroon5-live-in-korea-goyang-20270127 — NOL 26011315 '마룬5 내한공연' 2027.01.27 (수) 오후 8시 일치. B-4로 `general_sale_url`(NOL 상품) 보강, 일반 판매 문장 시제 교정
- ko-leeseungyoon-zero-goyang-20261211 — NOL 26015138 '2026 이승윤 콘서트 ［0］' 12/11~13 일치(오늘 첫 회). B-4로 `general_sale_url`·`image_url`(NOL 포스터) 보강
- ko-byunjinsub-time-machine-seoul-encore-20261219 — NOL 26015752 2026.12.19 일치. 티켓 오픈 문장 시제 교정
- ko-leeseungchul-the-voice-incheon-20261212 — NOL 26011556 2026.12.12 일치, 취소 공지 없음. 변경 없음
- ko-kwonjinah-this-winter-daegu-20261212 — NOL 26013115 2026.12.12~13 일치. 변경 없음
- B-3 링크: source/image/예매 URL 19개 — 사용자 PC curl 전부 200. 예매처 페이지의 '취소' 매치는 모두 환불규정 문구(공연 취소 아님)

**남은 것**: 트랙 A 대기 없음(12/9 이후 끝난·끝날 항목은 다음 회차 — 예: leeseungyoon 12/13, leeseungchul·davichi·dynamicduo 부산 12/12 등). 트랙 B 다음 순번(11/9 묶음 남은 것): ko-dynamicduo-once-in-a-while-busan-20261212(다음 회차엔 종료 — 졸업 처리로), ko-dynamicduo-once-in-a-while-daejeon-20261219, ko-kwonjinah-this-winter-busan-20261225, ko-parkseojin-my-name-is-seojin-god-seoul-20261225, ko-mumyeongjeonseol-busan-encore-20261231, ko-touched-highlight-v-seoul-20270123, 그 다음 ko-kenshi-yonezu-ghost-world-tour-incheon-20270114(11/12)
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. ko-and2ble `release_date`(12/05 vs 실제 첫날 12/04) 건은 이번 졸업 처리 후에도 미해결 — 운영자 판단 필요

---

## 2026-12-09 · ja

로테이션상 ja가 가장 오래된 점검일(2026-11-30)이라 선택. 대상 창: 2026-10-10 ~ 2027-02-07(오늘 ±60일), 창 안 항목 151건(끝난 것 83 / 예정 68). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-12-09). push 전 `validate-data.mjs` 통과(en 설명 복사 묶음 경고만 — Bryan Adams·Jonas Brothers). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-09`.

**트랙 A (졸업 처리) — 18건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null) + description 시제 교정(새 사실 추가 없음 — 진행 단정 대신 "組まれた/告知されていた/予定されていた"): ja-art-garfunkel-tokyo-20261201·ja-art-garfunkel-osaka-20261204([中止] 항목, 환불 기한 10/31 경과 반영), ja-martha-argerich-chopin-and-his-asia-20261201, ja-moonriders-winter-super-moon-20261201, ja-roth-bart-baron-gishiki-tokyo-20261204, ja-mochida-kaori-presence-tokyo-20261205, ja-the-piano-era-2026-20261205(12/6 종료), ja-evanescence-japan-2026-tokyo-20261201, ja-evanescence-japan-2026-osaka-20261204, ja-angerme-2026-aki-final-furinkazan-kiwami-20261202, ja-highlight-fancon-japan-20261205
- A-4 description 시제만: ja-khalid-japan-2026-20261203, ja-two-door-cinema-club-2026-20261130(12/2 종료), ja-abc-z-way-of-love-tour-20261014(11/24 종료), ja-highlow-sengoku-lovehate-20261118, ja-5-seconds-of-summer-2026-20261121, ja-nntt-peter-grimes-20261123(12/5 종료), ja-tyondai-braxton-japan-tour-20261124
- 의도적 제외(투어 진행 중): ja-jo0ji-ikari-tour-2026-20261101(12/19까지), ja-yonezu-kenshi-ghost-2026-20261106(12/17까지), ja-snowman-dome-tour-all-suite-sapporo-20261030(2027-01-07까지). 그 외 정규식 매치(bmsg·rei-makoto·bimi 등)는 이미 과거 맥락
- A-3: 끝난 항목 중 approx=true 없음

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- ja-chevon-sanshasanyou-budokan-20261220 — ぴあ 투어 페이지·리세일 목록: 12/20·21 武道館 18:30 유지, 취소 없음. 변경 없음
- ja-scandal-best-xmas-2026-20261224 — e+ 공식 페이지: 공연명 「BEST★Xmas 2026」, 개장18:00/개연19:00, 스탠딩 7,000엔·학생 6,000엔 확정 → "상세 후일 발표" 문장 교체, B-4로 `release_time` 19:00·`general_sale_url`(eplus.jp/scandal/) 보강
- ja-narumiya-yumemiangya-yokohama-20261225 — 공식 특설: FC 추첨(8/20~8/30)·각 선행 종료, 10/30 20:00 선착 일반판매(e+) → `presale=false`+`presale_end_datetime`, `general_sale=true`+datetime·URL 보강, 전석지정 5,800엔 반영
- ja-jeff-parker-eta-ivtet-bluenote-20270111 — 블루노트 공식: 1/11~13 일정·시간·9,900엔 일치. 끝난 선행 `presale=false`
- ja-takahata-mitsuki-premium-live-20270111 — 공식: 10/10 10:00 일반발매 개시(ぴあ), 注釈付指定席 10,000엔 → `presale=false`, `general_sale=true`+datetime·URL 보강, 선행 문장 시제 교정
- ja-sumika-laurens-library-20270123 — ローチケ: 三郷 1/23 "発売中"(プレリク抽選), 취소 없음. FC 선행 문장 시제만 교정
- ja-gretchen-parlato-bluenote-20270131 — 블루노트 공식: 1/31~2/2 일정·시간·9,500엔 일치. 끝난 선행 `presale=false`, 예약 문장 시제 교정
- ja-aimyon-tour-2027-20270206 — 전반 공연(2/6 포함) FC·CD 선행 기간 종료 → `presale=false`, 문장 시제 교정. 개장·개연 시각은 확인 실패(소스에 없음)
- B-3 링크: source/image/예매 URL 16개 — 사용자 PC curl 전부 200

**남은 것**: 트랙 A — jo0ji(12/19)·yonezu(12/17)·Snow Man(1/7) 투어 종료 후, 이번 주 이후 종료 공연(mwam·number_i 도쿄 12/9, kid-fresino 12/10 등). 트랙 B 다음 순번: 9/23 묶음(ja-dj-krush-tokyohum-osaka-20261224, ja-kismyft2-dome-tour-osaka-20261225, ja-dj-krush-tokyohum-tokyo-20261227, ja-befirst-5th-dome-tour-tokyo-20270111, ja-da-ice-day-dome-phase-tokyo-20270204), 그 다음 9/26 묶음(kid-fresino 오사카, ann-and-me). 지난 회차 피아노에라 l-tike URL은 이번 졸업 처리로 null
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음

---

## 2026-12-07 · en

로테이션상 en이 가장 오래된 점검일(2026-11-27)이라 선택. 대상 창: 2026-10-08 ~ 2027-02-05(오늘 ±60일), 창 안 항목 204건(끝난 것 147 / 예정 57). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-12-07). push 전 `validate-data.mjs` 통과(기존 설명 복사 묶음 경고만 — Ghost·Bryan Adams·Jonas Brothers). 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목은 `updated_at=2026-12-07`(예외 1건, 아래).

**트랙 A (졸업 처리) — 17건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null) + description 과거형(새 사실 추가 없음 — 진행 단정 대신 "was billed to / was scheduled to"로, 투어 잔여 일정 서술은 유지): en-dynamic-duo-once-in-a-while-seoul-20261127, en-cho-yong-pil-great-birth-seoul-20261127, en-nmixx-zero-frontier-finale-incheon-20261127("Show times have not yet been listed" 문장은 시효가 지나 삭제), en-gong-yoo-the-long-take-seoul-20261128, en-aespa-my-bogosipda-ae-fanmeeting-seoul-20261128, en-rock-the-bells-festival-2026-20261129, en-lord-huron-broken-bottle-nashville-20261201, en-syd-beard-tour-brooklyn-20261201, en-amorphis-insomnium-seattle-20261202, en-beat-fall-tour-inglewood-20261202, en-malcolm-todd-do-that-again-seoul-20261202, en-esdeekid-council-house-rat-london-20261203, en-panic-is-coming-again-seoul-20261204(12/6 종료), en-khalid-always-summer-somewhere-seoul-20261205, en-yuuri-live-2026-incheon-20261205, en-rain-the-smoke-seoul-20261205(12/6 종료), en-and2ble-winter-inside-fancon-seoul-20261205(서울 12/6 종료, 요코하마 12/11·12 문장 유지)
- 의도적 제외: en-yo-la-tengo-hanukkah-new-york-20261204 — 12/4~12/11 8일 연속 레지던시 진행 중(`festival_days` 없음, release_date=첫날). 12/12 이후 졸업 처리
- A-3: 끝난 항목 중 approx=true 없음(en-post-malone은 창 밖으로 빠짐). en-nexz "will" 매치는 지난 회차와 동일 판단(과거 맥락)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순. en-jonas-brothers-…-denver는 설명 복사 묶음 때문에 `updated_at`을 못 찍어 지난 회차 확인으로 갈음하고 건너뜀)
- **en-the-darkness-cardiff-20261213 / -brighton-20261215 / -london-20261216 — 서포트 교체 반영**(지난 회차 이월 최우선분): Nation.Cymru(카디프 12/13, Feeder·A 스페셜 게스트)·지난 회차 확인한 밴드 공식/Planet Rock 근거로 Brothers Osborne → Feeder 교체. 취소·연기 없음
- en-syd-beard-tour-los-angeles-20261216 — Discotech: 12/16 The Wiltern 판매 중. B-4로 `general_sale_url`(Ticketmaster 이벤트 페이지) 보강 — PC curl 401(티켓마스터 봇 차단 패턴)
- en-jonas-brothers-burning-up-all-over-again-belmont-park-20261219 — Songkick·TickPick: 12/19 UBS Arena 19:30 유지. "Deleasa joins" 문법만 "join"으로 교정. ⚠️ 설명 복사 묶음(덴버 69%·프루덴셜 65%·필라델피아 54%)이라 `updated_at`을 찍으면 `validate-data.mjs`가 막음 → `updated_at` 미갱신
- en-backstreet-boys-into-the-millennium-nye-las-vegas-20261231 — FOX5(8/10)·Pollstar: 12/31·1/1·1/2 Sphere 유지. 지난 예매 문장 과거형 교정, 끝난 선예매 `presale=false`
- en-70000-tons-of-metal-2027-20270114 — KNAC: 1/14~18 Freedom of the Seas, 마이애미↔푸에르토플라타, 3,000장 일치. 변경 없음
- en-david-byrnes-night-manchester-20270115 — ents24: 1/15(금) New Century 19:00, 취소 공지 없음. B-4로 `release_time` 19:00 보강
- B-3 링크: source/image/예매 URL 13개 — aegpresents·wikimedia 이미지·pollstar·ticketmaster.com(아티스트 페이지 2)·blabbermouth·universe·nme 200. ticketmaster.co.uk 3개 401, xfinitymobilearena 406, jambase 403 — 지난 회차와 같은 봇 차단 패턴이고 같은 공연을 다루는 다른 페이지로 생존 확인해 그대로 둠

**남은 것**: 트랙 A — Yo La Tengo 레지던시(12/11 종료 후), 이번 주 종료 공연들(slowdive 12/8, The Darkness 글래스고~버밍엄 등). 트랙 B 다음 순번: en-eagles-sphere-residency-las-vegas-20270115, en-john-mulaney-takes-manhattan-msg-20270115, en-aespa-synk-complaexity-london-20270116, en-system-of-a-down-faith-no-more-sydney-20270122, en-david-byrnes-night-london-20270123, en-simple-minds-sacrosanct-20270129, 그 다음 9/22 묶음(maroon-5-seoul 등)
**운영자/리서처 참고(추가 안 함)**: ① Jonas Brothers 투어 항목 설명 복사 묶음 때문에 Auditor가 덴버·벨몬트파크 `updated_at`을 못 찍는다 — 설명 차별화는 리서처 몫(지난 회차부터 반복) ② Consequence 일정에 Backstreet Boys Sphere 12/26 공연이 보임 — en 미등록 여부 확인 권장(미검증) ③ 그 외 신규 미등록 공연 발견 없음

---

## 2026-12-04 · ko

로테이션상 ko가 가장 오래된 점검일(2026-11-25)이라 선택. 대상 창: 2026-10-05 ~ 2027-02-02(오늘 ±60일), 창 안 항목 145건(끝난 것 81 / 예정 64). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-12-04). push 전 `validate-data.mjs` 통과(기존 en 설명 복사 묶음 경고만). 이번 회차는 사용자 PC 셸(device_bash)에서 실행. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-12-04`.

**트랙 A (졸업 처리) — 6건**
- A-1/A-2 끝난 공연(11/27~12/2)의 예매 필드·플래그 정리(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null) + description 시제 교정(새 사실 추가 없음, 진행 단정 대신 "일정을 잡았다/열렸다/안내됐다"): ko-dynamicduo-once-in-a-while-seoul-20261127(11/29 종료, NOL URL 잔존 — 12월 부산·대전 문장은 유지), ko-joyongpil-great-birth-seoul-20261127(11/29 종료, yes24 URL 잔존), ko-nmixx-zero-frontier-finale-incheon-20261127(11/29 종료 — 지난 회차 확인 건), ko-gongyoo-the-long-take-seoul-20261128(presale/general_sale=true 잔존), ko-aespa-my-bogosipda-ae-fanmeeting-seoul-20261128(11/29 종료, 멜론 URL·플래그 잔존), ko-malcolmtodd-do-that-again-seoul-20261202
- A-3: 끝난 항목 중 approx=true 없음(ko-postmalone은 창 밖으로 빠짐)
- 확인 후 손대지 않음: jarasum·roykim-year-end·lisa·triples·txt·riize·bol4의 "예정" 매치는 과거 맥락 — 지난 회차 판단과 동일

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순)
- ko-bulnabang-monster-farm-seoul-20261223 — 멜론 오픈공지 13108 생존, 공연일시 12/23(수) 19:30 일치. 티켓 오픈 문장 시제 교정
- ko-baekhyunjin-health-seoul-20261226 — 멜론 오픈공지 13109 생존, 12/26(토) 19:00·12/27(일) 18:00 일치. 예매 문장 시제 교정
- ko-epikhigh-2027-concert-seoul-20270122 — 멜론 상품 213943 '에픽하이 콘서트' 2027.01.22~24 KSPO DOME 확인, iMBC 기사와 일치. B-4로 `general_sale_url`(멜론 상품 페이지) 보강. source_url(tvreport)은 PC curl 403(봇 차단)이나 검색 색인에 정상 노출 — 유지
- ko-khalid-always-summer-somewhere-goyang-20261205 — NOL 26009919 2026.12.05 일치, 취소 공지 없음. 변경 없음
- ko-yuuri-live-2026-seoul-20261205 — NOL 26010352 2026.12.05~06 일치, 일간스포츠(11/15) 인천 인스파이어 아레나 개최 재확인. 변경 없음
- ko-slowdive-live-2026-seoul-20261208 — NOL 26012276 2026.12.08 일치, 취소 공지 없음. 변경 없음
- ko-domi-jdbeck-who-asked-seoul-20261212 — NOL 26012221 2026.12.12 일치. B-4로 `general_sale_url`(인터파크 상품 URL) 보강, 티켓 오픈 문장 시제 교정
- ko-wavetoearth-seoul-20261219 — NOL 26012666 2026.12.18~20 일치. 변경 없음
- B-3 링크: source/image/예매 URL 14개 — 13개 200, tvreport 1개 403(봇 차단, 위 참고). 취소·연기 공지 없음

**남은 것**: 트랙 A 대기 없음(12/5 이후 끝나는 항목은 다음 회차). 트랙 B 다음 순번(10/29 묶음 남은 것): ko-parkjinyoung-wet-seoul-20261224, ko-hanroro-question-mark-incheon-20270102, ko-fujiikaze-prema-world-tour-seoul-20270109, ko-maroon5-live-in-korea-goyang-20270127, 그 다음 11/2 묶음(kanaboon·mumyeongjeonseol·kimjanghoon 12/5는 다음 회차엔 종료 — 졸업 처리로, leeseungyoon 12/11·byunjinsub 12/19)
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. 지난 회차 ko-and2ble `release_date`(12/05 vs 실제 첫날 12/04) 건은 여전히 미해결 상태로 보임 — 운영자 판단 필요

---

## 2026-11-30 · ja

로테이션상 ja가 가장 오래된 점검일(2026-11-23)이라 선택. 대상 창: 2026-10-01 ~ 2027-01-29(오늘 ±60일), 창 안 항목 144건(끝난 것 73 / 예정 71). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-11-30). push 전 `validate-data.mjs` 통과(en 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-30`.

**트랙 A (졸업 처리) — 11건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리(§7대로 플래그 false + 존재하는 예매 URL·datetime 필드 null) + description 시제 교정(새 사실 추가 없음, 진행 단정 대신 "組まれた/告知されていた/位置づけられていた"): ja-red-bull-symphonic-awich-20261117(11/27 요코하마로 4공연 종료 — 지난 회차 이월분), ja-hinatazaka46-hinakuri-2026-kobe-20261121(11/23 종료 — 이월분, 12월 도쿄·아이치 문장은 유지), ja-wolf-alice-japan-2026-tokyo-20261123, ja-wolf-alice-japan-2026-osaka-20261125, ja-iron-maiden-run-for-your-lives-yokohama-20261124, -20261125, ja-martha-argerich-akikos-piano-20261125, ja-queens-of-the-stone-age-2026-20261125(11/28 오사카로 종료), ja-psychic-fes-2026-20261128, ja-tofubeats-live-in-tokyo-2026-20261129, ja-ayaka-20th-anniversary-live-tour-budokan-20261129
- 의도적 제외(투어 진행 중 본항목): ja-jo0ji-ikari-tour-2026-20261101(12/19까지, presale=true·FC URL 잔존), ja-yonezu-kenshi-ghost-2026-20261106(12/17까지). 그 외 시제 정규식 매치는 지난 회차와 동일 판단(과거 맥락)
- A-3: ja-post-malone-2026-20261006 approx=true 유지(지난 회차와 동일)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- ja-mochida-kaori-presence-tokyo-20261205 — PR TIMES 공지 생존, 12/5 草月ホール 일치. 변경 없음(l-tike `general_sale_url`은 사용자 PC·클라우드 양쪽 타임아웃 — 지난 회차부터 계속되는 환경 문제라 그대로 둠)
- ja-the-piano-era-2026-20261205 — **`general_sale_url` 교체**: eplus.jp/pianoera2026 이 두 경로 재확인 모두 404 → 검색에 "THE PIANO ERA 2026" 제목으로 잡히는 ローソンチケット 상품 페이지(gLcode=71984)로 교체(l-tike 접속 불가로 본문은 미확인 — 다음 회차 재확인 권장). 취소 공지 없음
- ja-fkj-tyber-tour-tokyo-20261210 — Live Nation H.I.P. 공식: 10/2 전석 SOLD OUT, "선행에서 규정 매수 도달 시 일반발매 없음". `presale=false`, "一般発売は未定" → 매진·일반발매 없음으로 교정
- ja-mei-ehara-domino-tokyo-20261211 — CDJournal: 12/11 LIQUIDROOM 18:30/19:30 일치. 어색한 학생권 문장을 원문 표기(一般5,500円/学割4,500円)로 교정, B-4로 `general_sale_url`(eplus.jp/meiehara) 보강
- ja-kuwata-keisuke-natsumatsuri-2026-add-20261216 — 공식 특설: 12/16 開場17:30/開演18:30 → `release_time` 보강. "詳細は秋頃発表予定"를 확정 개연 시각(요코하마 12/28 18:30·12/30 18:00·12/31 21:30, 18세 미만 입장 불가)·FC 접수(10/30~11/9)·플레이가이드 접수(11/20~26)로 교체
- ja-mega-shinnosuke-oneman-2026-20261218 — e+: 일반발매(선착) 11/15 10:00~12/14 18:00 접수 중 → `general_sale=true`+datetime·end·URL 보강, 1문장 추가
- ja-city-garden-machida-20261219 — e+: 일반발매 "予定枚数終了" → `general_sale=false`, 1문장 반영. 공식 사이트·이미지 200
- ja-murasaki-50th-anniversary-20261219 — **사실 교정**: "ドキュメンタリー映画の公開も控えている"는 틀림 — CDJournal 원문상 영화 『紫 MURASAKI 伝説のロック・スピリッツ』는 2023년 1월 공개 → 과거 사실로 교정. 선행 접수 문장 시제 교정
- B-3 링크: source/image/예매 URL 13개 — 200 10개, eplus 피아노에라 404(교체), l-tike 2개·musictribunetokyo 1개는 두 경로 모두 타임아웃(환경 문제로 판단, source_url은 유지)

**남은 것**: 트랙 A 대기 없음(진행 중 투어 본항목 jo0ji 12/19·yonezu 12/17 종료 후 처리). 트랙 B 다음 순번: ja-narumiya-yumemiangya-yokohama-20261225, ja-chevon-sanshasanyou-budokan-20261220, ja-scandal-best-xmas-2026-20261224, ja-jeff-parker-eta-ivtet-bluenote-20270111, ja-takahata-mitsuki-premium-live-20270111, ja-sumika-laurens-library-20270123, 그 다음 9/23 묶음(dj-krush·kismyft2·befirst). 피아노에라 l-tike URL 본문 재확인
**리서처 참고(추가 안 함)**: ① 桑田佳祐 夏祭りツアー 熊本 振替公演 2027-01-26·27 グランメッセ熊本(8월 공연 개최 보류분, 공식 특설) — ja 미등록 여부 확인 권장 ② 신규 미등록 공연 그 외 발견 없음

---

## 2026-11-27 · en

로테이션상 en이 가장 오래된 점검일(2026-11-20)이라 선택. 대상 창: 2026-09-28 ~ 2027-01-26(오늘 ±60일), 창 안 항목 219건(끝난 것 150 / 예정 69). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-11-27). push 전 `validate-data.mjs` 통과(기존 설명 복사 묶음 경고만 — Bryan Adams·Jonas Brothers 등). 고친 항목·트랙 B 확인 항목은 `updated_at=2026-11-27`(예외 1건, 아래).

**트랙 A (졸업 처리) — 12건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 + description 과거형(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null. 새 사실 추가 없음 — 실제 진행 단정 대신 "was scheduled to / were billed to"로, 투어 잔여 일정 서술은 유지): en-jamila-woods-10-years-of-heavn-portland-20261119·en-katseye-wildworld-tour-oakland-20261119(지난 회차 이월분), en-jorja-smith-kings-theatre-20261121, en-katseye-wildworld-tour-los-angeles-20261121, en-monsta-x-the-x-nexus-encore-incheon-20261121(11/22 종료), en-steve-lacy-hollywood-bowl-20261121, en-trans-siberian-orchestra-denver-20261121, en-cravity-sonorous-busan-20261121, en-roy-kim-roy-live-tour-seoul-20261120, en-syd-beard-tour-atlanta-20261124, en-chenle-leles-show-2-seoul-20261124, en-nia-archives-emotional-world-tour-london-20261126
- A-3: en-post-malone-big-stadium-seoul-20261002 approx=true 유지(지난 회차와 동일 판단)
- 오탐(손대지 않음): "were scheduled to" 매치 다수는 이미 과거형, en-nexz-saucin-the-world-seoul-20261018 "will"은 지난 회차와 동일 판단

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- en-esdeekid-council-house-rat-london-20261203 — ents24(AXS 공식 판매)·Stereoboard: 12/3(목) OVO Arena Wembley 유지, 취소 없음. 지난 일반예매 문장·투어 시작 문장 시제 교정
- **en-the-darkness-glasgow-20261208 / -leeds-20261209 / -manchester-20261211 / -birmingham-20261212 — 서포트 교체 반영**: 밴드 공식(thedarknesslive.com 10/15)·Planet Rock(10/15)·Nation.Cymru(10/29) — Brothers Osborne 하차, Feeder가 스페셜 게스트로 대체(A는 유지). 7개 공연 일정(글래스고 12/8 포함) 변동 없음. description의 Brothers Osborne 문장을 Feeder로 교체
- en-jonas-brothers-burning-up-all-over-again-denver-20261209 — Pollstar 투어 일정·Discotech: 12/9 Ball Arena 유지(Magnus Ferrell·Deleasa 서포트). 변경 없음. ⚠️ 이 항목은 기존 설명 복사 묶음(필라델피아·벨몬트파크·프루덴셜센터와 55~69% 유사)에 걸려 있어 `updated_at`을 오늘로 찍으면 `validate-data.mjs`가 오류로 막는다 — `updated_at` 미갱신(다음 회차가 다시 잡을 수 있음, 확인 완료 상태)
- en-goose-goosemas-atlantic-city-20261211 — Boardwalk Hall 공식 이벤트 페이지: 12/11·12 Goosemas Night 1·2 판매 중. 변경 없음
- en-iron-maiden-50th-anniversary-box-set-20261211 — ironmaiden.com 공지: 12/11 발매(미국은 1/8) 일치. 변경 없음
- B-3 링크: 8건 source/image/예매 URL 12개 — aegpresents·ironmaiden(클라우드 경로)·wikimedia 이미지 2개·ticketmaster.com 200. ovoarena·xfinitymobilearena 406, axs·jambase 403, ticketmaster.co.uk 401/403 — 두 경로(사용자 PC·클라우드) 재확인 모두 봇 차단 패턴, 같은 공연을 다루는 다른 페이지로 생존 확인해 그대로 둠
- 지난 회차 운영자 참고 ① 해소: The Darkness 항목들의 `image_url`(HollywoodVampsSSe200618-69)은 Raph_PH 촬영 "The Darkness at SSE Arena Wembley 2018" 사진(Nation.Cymru 캡션 CC BY 2.0)이라 정상

**남은 것**: 트랙 B 다음 회차 **최우선** — en-the-darkness-cardiff-20261213 / -brighton-20261215 / -london-20261216 description도 Brothers Osborne 서포트로 남아 있음(상한 8건이라 이번에 못 고침, 같은 출처로 Feeder 교체만 하면 됨). 그 다음 en-syd-beard-tour-los-angeles-20261216, en-jonas-brothers-burning-up-all-over-again-belmont-park-20261219, en-backstreet-boys-into-the-millennium-nye-las-vegas-20261231, en-70000-tons-of-metal-2027-20270114, en-david-byrnes-night-manchester-20270115. 트랙 A 대기 없음
**운영자/리서처 참고(추가 안 함)**: ① Jonas Brothers 투어 항목 설명 복사 묶음 때문에 Auditor가 확인 후 `updated_at`을 못 찍는다 — 설명 차별화는 리서처 몫 ② AEG 이벤트 페이지 일정표에 글래스고(DF Concerts 주관 추정)가 빠져 있지만 Planet Rock 일정엔 12/8 OVO Hydro 포함 — 변동 아님 ③ 신규 미등록 공연 발견 없음

---

## 2026-11-25 · ko

로테이션상 ko가 가장 오래된 점검일(2026-11-18)이라 선택. 대상 창: 2026-09-26 ~ 2027-01-24(오늘 ±60일), 창 안 항목 160건(끝난 것 97 / 예정 63). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-11-25). push 전 `validate-data.mjs` 통과(기존 en 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-25`.

**트랙 A (졸업 처리) — 13건**
- A-1/A-2 끝난 공연(11/17~11/24)의 예매 필드·플래그 정리 + description 과거형(§7대로 플래그 false + 존재하는 예매 URL·datetime 필드 null, 시제만 교정 — 새 사실 추가 없음, 진행 단정 대신 "잡혔다/소개됐다/발표됐다" 사용): ko-5sos-everyones-a-star-seoul-20261119(`general_sale=true`+datetime 잔존), ko-mumyeongjeonseol-daegu-encore-20261121(NOL URL 잔존), ko-wonderlivet-2026-20261120(11/22 종료, yes24 URL 잔존), ko-monstax-the-x-nexus-encore-incheon-20261121(11/22 종료, 인터파크 URL 잔존), ko-the-greatest-sohyang-kimkitae-daejeon-20261121(티켓링크 URL 잔존), ko-soran-layering-seoul-20261121(11/22 종료), ko-chenle-leles-show-2-seoul-20261124(yes24 URL 잔존), ko-cravity-sonorous-busan-20261121, ko-sjf-theater-baekyerin-yoonseokcheol-seoul-20261117(지난 회차 의도적 제외 건 — 11/21 원 회차까지 끝나 이번에 졸업)
- A-4 description 시제만 4건: ko-kokyungpyo-kyungpyo-night-seoul-20261121, ko-roykim-year-end-concert-seoul-20261121(11/22 종료), ko-kwonjinah-save-me-seoul-20261106(12월 대구·부산 'THIS WINTER' 문장은 미래라 유지), ko-roykim-cry-out-loud-20261006(music_release — "콘서트를 연다"→"일정을 잡았다")
- A-3: ko-postmalone-big-stadium-tour-seoul-20261002 approx=true 유지(지난 회차와 동일 판단)
- 확인 후 손대지 않음: okf·edc·persona·youngtak·jarasum·lisa·triples·txt·riize·bol4의 "예정" 매치는 과거 맥락 — 지난 회차 판단과 동일

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순)
- ko-nmixx-zero-frontier-finale-incheon-20261127 — NOL 26013946: 11/27~29 INSPIRE ARENA 유지, iMBC(10/28) "전 회차 전석 매진". 끝난 선예매 `presale=false`, 매진 사실 1문장 반영·시제 교정
- ko-and2ble-winter-inside-fancon-seoul-20261205 — 멜론 공지 13055 생존·12/5·6 일치. 스포츠경향(10/29)·위버스 공지 40455: 매진으로 **12월 4일 회차 추가**(추가 회차 일반예매 10/30 20:00 멜론). description에 반영, 시제 교정. `release_date`·id는 12/05 그대로 둠(아래 참고)
- ko-namjin-60th-chilgok-20261206 — 티켓링크 공지 66138 생존, NOL 26014565(12/6 인당아트홀, 10/13 11:00 오픈) 확인. B-4로 `general_sale_url`(NOL) 보강, 시제 교정
- ko-binyeseo-gift-seoul-20261227 — NOL 26014308(12/27 코엑스아티움 우리은행홀) 확인. B-4로 `general_sale_url` 보강, 시제 교정
- ko-vos-2nd-reunion-cheonan-20261218 / -gyeongsan-20261226 — NOL 26014346·26014299: 12/18 천안시청 봉서홀·12/26 천마아트센터 일치. 시제 교정
- ko-kimjungmin-jeongminihyeong-seoul-20261225 — NOL 26014375: 12/25 성암아트홀 일치. 시제 교정
- ko-humpback-hello-anew-seoul-20270123 — 예스24 60207: PC UA는 봇매니저 차단, 모바일 페이지로 재확인 시 2027.01.23 YES24 LIVE HALL 정상. 시제 교정
- B-3 링크: 8건 source/image/예매 URL 16개 접속 — 전부 200(yes24는 봇 차단 리다이렉트, 재확인으로 생존 판단). 취소·연기 공지 없음

**남은 것**: 트랙 A 대기 없음. 트랙 B 다음 순번: ko-bulnabang-monster-farm-seoul-20261223, ko-baekhyunjin-health-seoul-20261226, ko-epikhigh-2027-concert-seoul-20270122, ko-nctwish-face-our-wish-seoul-20270115, 그 다음 10/29 묶음(dynamicduo·joyongpil·gongyoo·aespa 등 11/27~28 임박분 우선). 고경표 팬미팅 publisher 원문 확인은 공연 종료로 종결
**운영자/리서처 참고**: ko-and2ble 항목은 실제 첫날이 12/4로 바뀌었는데 `release_date`=12/05 — 캘린더에 12/4 회차가 안 잡힘. id 변경 동반 사안이라 Auditor가 건드리지 않음(en-and2ble 연결 항목도 동일 확인 권장). NOL에 남진 60주년 투어 대전(26014606)·창원(26014560), V.O.S '제2회 동창회' 성남·청주·광주·부산·전주·대전 회차 상품 있음 — 미등록 여부 확인 권장(추가 안 함)

---

## 2026-11-23 · ja

로테이션상 ja가 가장 오래된 점검일(2026-11-16)이라 선택. 대상 창: 2026-09-24 ~ 2027-01-22(오늘 ±60일). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-11-23). push 전 `validate-data.mjs` 통과(en 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-23`.

**트랙 A (졸업 처리) — 11건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리(§7대로 플래그 false + 존재하는 예매 URL·datetime 필드 null): ja-number-i-no3-sapporo-20261024(FC 선행 필드 잔존), ja-endrecheri-billboard-live-tour-2026-osaka-20261116, ja-highlow-sengoku-lovehate-20261118(`general_sale=true`+URL 잔존), ja-yonezu-kenshi-ghost-osakajo-hall-20261118, ja-fujii-kaze-piano-recital-20261120, ja-fujii-kaze-piano-recital-20261121, ja-hotsquall-full-power-oneman-20261120(`general_sale=true` 잔존), ja-jxj-journey-into-dreaming-japan-20261121(11/22 종료), ja-silica-gel-ballad-of-you-20261121(`general_sale=true`+e+ URL 잔존), ja-second-backer-final-sendai-20261122
- 위 중 description 시제 교정(새 사실 추가 없음, 실제 진행 단정 대신 "組まれた/告知されていた"): endrecheri, highlow, fujii-kaze 2건, hotsquall, jxj, silica-gel
- 사실 교정: ja-number-i-no3-sapporo-20261024 "ナゴヤ3公演…計9公演" → "ナゴヤ3日間4公演…計10公演"(ぴあ 516108 투어 정보: 1/10 2회 공연, 全10公演)
- 의도적 제외(투어/연속 공연 진행 중): ja-red-bull-symphonic-awich-20261117(한 항목에 11/27 요코하마까지 4공연), ja-hinatazaka46-hinakuri-2026-kobe-20261121(오늘 11/23이 3일째), jo0ji-ikari-tour·yonezu-kenshi-ghost 투어 본항목. tense 정규식 매치 나머지(ringo·abc-z·bmsg·charlie-puth 등)는 지난 회차와 동일 판단(과거 맥락)
- A-3: ja-post-malone-2026-20261006 approx=true 유지(지난 회차와 동일)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- ja-psychic-fes-2026-20261128 — ぴあ 공연 정보: 11/28 DAY 13:00~ / NIGHT 22:00~ 유지, 취소 없음. 라인업이 29→53조로 늘어 `festival_days` lineup에 추가 24조 반영, 문장의 "29組"를 "ぴあ時点で53組ほか"로 교체
- ja-two-door-cinema-club-2026-20261130 — 크리에이티브맨 공식: 3공연 모두 발매 중, 開場18:00/開演19:00 일치. 도쿄 서포트 액트 chilldspot 1문장 추가
- ja-martha-argerich-chopin-and-his-asia-20261201 — KAJIMOTO 11/16 "曲順変更と曲目・出演者追加" 반영(지난 회차 이월분): 현행 프로그램의 趙静(チェロ)×アルゲリッチ ショパン「序奏と華麗なるポロネーズ」 1문장 추가
- ja-moonriders-winter-super-moon-20261201 — e+ 아티스트 페이지(12/1 국제포럼 C 18:30, 프레오더 접수 중)·홋카이도신문 PR(10/27)로 개최 확인. 지난 9월 레코발 투어 문장 시제 교정
- ja-number-i-no3-osaka-20261202 — ぴあ 516108: 12/2 開場16:30/開演18:30 일치. "全9公演"→"全10公演" 교정
- ja-khalid-japan-2026-20261203 — Live Nation H.I.P. 공식: 12/3 유지, A席 SOLD OUT. `publisher`=Live Nation H.I.P. 보강(B-4), 매진 사실 1문장 추가
- ja-roth-bart-baron-gishiki-tokyo-20261204 — e+ 페이지: 12/4 草月ホール 開場18:15/開演19:00 일반발매 중. 변경 없음
- ja-tatsuro-yamashita-performance-2026-20261204 — e+ tatsuro2026-c 공연 목록: 12/4·5 フェスティバルホール가 파이널, 전 20공연 일치. 투어 경로에서 빠져 있던 あきた芸術劇場ミルハス(11/26)·仙台サンプラザホール(11/28) 추가
- B-3 링크: 8건 source/image/예매 URL 15개 접속 — 15개 모두 200. tobe-official(Number_i 삿포로 presale_url, 졸업 처리로 null)은 JS 렌더라 본문 확인 불가. l-tike.com은 이번에도 타임아웃(환경 문제, 해당 필드 없음)

**남은 것**: 트랙 A 대기 — ja-hinatazaka46-hinakuri-2026-kobe-20261121(11/24부터), ja-red-bull-symphonic-awich-20261117(11/28부터). 트랙 B 다음 순번: ja-mochida-kaori-presence-tokyo-20261205, ja-the-piano-era-2026-20261205, ja-fkj-tyber-tour-tokyo-20261210, ja-mei-ehara-domino-tokyo-20261211, ja-kuwata-keisuke-natsumatsuri-2026-add-20261216부터
**리서처 참고(추가 안 함)**: ① ムーンライダーズ「moonriders LIVE 2026 The Tokyo 7」2026-12-30 Zepp Haneda(TOKYO) 미등록(홋카이도신문 PR 1397422). ② ja-hinatazaka46-hinakuri-2026-kobe-20261121 `festival_days` 부재로 3일 공연이 11/22부터 종료 판정되는 문제 여전

---

## 2026-11-20 · en

로테이션상 en이 가장 오래된 점검일(2026-11-13)이라 선택. 대상 창: 2026-09-21 ~ 2027-01-19(오늘 ±60일), 창 안 항목 224건(끝난 것 146 / 예정 78). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-11-20). push 전 `validate-data.mjs` 통과(기존 설명 복사 묶음 경고만 — Ghost·Bryan Adams·Jonas Brothers). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-20`.

**트랙 A (졸업 처리) — 15건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 + description 해당 공연 문장 과거형(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null. 새 사실 추가 없음 — 실제 진행 단정 대신 "were scheduled to / was billed"로, 투어 잔여 일정 서술은 유지): en-dave-matthews-band-fall-tour-new-york-20261112(지난 회차 이월분, MSG 11/13 종료 후 일반예매 정리), en-txt-steal-the-wind-seoul-20261113(11/15 종료), en-camp-flog-gnaw-carnival-2026-20261114(11/15 종료, AXS general_sale_url 잔존), en-jorja-smith-what-are-the-odds-los-angeles-20261114, en-rush-fifty-something-pittsburgh-20261115, en-silverstein-story-of-the-year-camp-screamo-2-seattle-20261116, en-usher-chris-brown-rb-tour-los-angeles-20261116, en-amorphis-insomnium-boston-20261117, en-jonas-brothers-hollywood-bowl-20261118, en-lindsey-stirling-snow-waltz-hollywood-20261118, en-5sos-everyones-a-star-seoul-20261119, en-jang-wooyoung-solo-concert-seoul-20261114, en-mma-2026-20261114(festival_days 11/15 종료, 출연은 "announced for"로), en-billlie-the-heist-squad-fancon-seoul-20261115, en-cravity-sonorous-seoul-20261114(11/21 부산 별도 항목은 손대지 않음)
- A-3: en-post-malone-big-stadium-seoul-20261002 approx=true 유지(지난 회차와 동일 판단)
- 오탐(손대지 않음): "on sale" 매치 다수(ocean-way·michelle-branch·ringo·rush-houston·lets-rock·monsta-x·godsmack·triples·national·jodeci·faint·quadeca·jannabi·park-jinyoung)는 "went on sale" 등 과거 맥락, nice-as-fuck·nexz는 지난 회차와 동일 판단

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- en-down-volume-v-20261120 — Blabbermouth·The Metallist·iMusic(Nuclear Blast 4065629770402): 11/20 발매 일치. 변경 없음(오늘 발매라 시제 유지)
- en-katseye-wildworld-tour-los-angeles-20261121 — Crypto.com Arena 공식 이벤트 페이지(katseye26)·LA Live 생존, 11/21·22 양일. 취소 없음. 변경 없음
- en-syd-beard-tour-atlanta-20261124 / en-syd-beard-tour-brooklyn-20261201 — Pollstar 원문 생존, 취소 공지 없음. 변경 없음
- en-nia-archives-emotional-world-tour-london-20261126 — AEG Presents 이벤트 페이지 생존, ents24·Stereoboard에 11/26 Alexandra Palace 유지. 변경 없음
- en-the-darkness-crock-of-hits-20261127 — Louder·Spill·Earache: 11/27 발매 일치. 변경 없음
- en-rock-the-bells-festival-2026-20261129 — NJArts·Pollstar: 11/29 Prudential Center 유지. "Further additions are promised" 문장이 낡아 Pollstar(9/17) "Adds Raekwon, Ghostface Killah" 기준으로 교체, `developer`·`festival_days` 라인업에 두 명 추가(Onyx 등 기타 추가분은 원문 미확인이라 미기입)
- en-beat-fall-tour-inglewood-20261202 — YouTube Theater 공식 이벤트 페이지(beat-1) 존재, 취소 없음. 변경 없음
- B-3 링크: 8건 source/image/예매 URL 12개 접속 — 재확인 후 9개 200. ticketmaster(BEAT)·axs.com UK(Nia Archives) 403 2회 — 봇 차단으로 판단. upload.wikimedia.org(Nia Archives 이미지) 429 레이트리밋, Commons 파일 페이지 200이라 생존 판단. `www.rockthebellsfestival.com`은 TLS 인증서 오류(self-signed)로 접속 불가, apex `rockthebellsfestival.com`은 200 — 프록시 경로 문제일 수 있어 단정 안 하고 그대로 둠(다음 회차 재확인)

**남은 것**: 트랙 A 대기 없음. en-jamila-woods-10-years-of-heavn-portland-20261119 / en-katseye-wildworld-tour-oakland-20261119는 점검 시각 기준 현지(PT) 날짜가 아직 11/19라 미종료 — 다음 회차 트랙 A 대상. 트랙 B 다음 순번: en-esdeekid-council-house-rat-london-20261203, en-the-darkness-glasgow-20261208, en-jonas-brothers-burning-up-all-over-again-denver-20261209, en-the-darkness-leeds-20261209, en-goose-goosemas-atlantic-city-20261211, en-iron-maiden-50th-anniversary-box-set-20261211부터
**운영자/리서처 참고(추가 안 함)**: ① en-the-darkness-crock-of-hits-20261127 `image_url` 파일명이 "HollywoodVamps…"라 The Darkness 사진이 아닐 가능성 — 확인 권장(생존 링크라 손대지 않음) ② Camp Flog Gnaw `festival_days` 미보강 건은 이미 종료 ③ 신규 미등록 공연 발견 없음

---

## 2026-11-18 · ko

로테이션상 ko가 가장 오래된 점검일(2026-11-09)이라 선택. 대상 창: 2026-09-19 ~ 2027-01-17(오늘 ±60일), 창 안 항목 159건(끝난 것 94 / 예정 65). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-11-18). push 전 `validate-data.mjs` 통과(기존 en 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-18`.

**트랙 A (졸업 처리) — 8건**
- A-1/A-2 끝난 공연(11/13~11/15)의 예매 필드·플래그 정리 + description 과거형(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null, 시제만 교정 — 새 사실 추가 없음): ko-kimfeel-journey-concert-seoul-20261114("세트리스트가 예상된다" 문장 삭제→"맞물린 일정이었다"), ko-choiyuree-stay-daegu-20261114, ko-txt-steal-the-wind-seoul-20261113, ko-lyn-home-seoul-20261113, ko-jangwooyoung-solo-concert-seoul-20261114(이후 효고·도쿄·타이베이 일정 문장은 미래라 유지), ko-billlie-the-heist-squad-fancon-seoul-20261115, ko-mma-2026-20261114(출연은 "출연진으로 발표됐다"로 실제 진행 단정 회피), ko-cravity-sonorous-seoul-20261114(11/21 부산 문장 유지)
- A-3: ko-postmalone-big-stadium-tour-seoul-20261002 approx=true 유지(지난 회차와 동일 판단)
- ⚠️ **의도적 제외 — ko-sjf-theater-baekyerin-yoonseokcheol-seoul-20261117**: `release_date`는 추가된 11/17 회차지만 원래 회차 11/21(토)이 남아 있어 판매 중. 졸업 처리 안 함. 다만 `hasEventEnded()`가 release_date만 보므로(festival_days는 festival 전용) **화면에선 이미 예매 종료로 표시되고 있을 것** — 데이터 구조 문제라 Auditor 권한 밖. 운영자/리서처 판단 필요(11/21 회차 별도 항목 분리 등)
- 확인 후 손대지 않음: kimyongbin·okf·edc·persona·youngtak·jarasum·bol4·lisa·triples·riize의 "예정" 매치는 과거 맥락 — 지난 회차 판단과 동일. txt의 "추후 공지될 예정이었다"는 이번 교정 결과

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 오래된 순 7건 + 3일 앞 임박 1건)
- ko-mulasakiima-purple-shelter-seoul-20261212 — 스포츠경향(9/17) 첫 내한 기사로 12/12 일정 재확인, 취소 공지 없음. 변경 없음
- ko-penthouse-neon-garden-seoul-20261219 — 씨네플레이 기사로 12월 첫 단독 내한 재확인, 취소 공지 없음. 변경 없음
- ko-the-greatest-sohyang-kimkitae-goyang-20261212 / ko-johangjo-saenggak-goyang-20261212 / ko-kimjanghoon-dasinalda-goyang-20261213 — 티켓링크 오픈 공지(66074/66073/66075) 생존·날짜·시각 일치, NOL 상품(26014150/26014100/26014108)도 같은 날짜·공연장으로 판매 중. B-4로 `general_sale_url`(NOL) 보강, 소향·조항조는 "티켓링크와 NOL 티켓에서 예매한다"로 문장 보강
- ko-yuhki-kuramoto-peacefully-gimhae-20261215 / -daegu-20261216 — NOL 26014068·26013986: 12/15 김해 마루홀·12/16 천마아트센터 19:30 일치(11/24 일괄배송). 지난 일반예매 문장 시제 교정
- ko-the-greatest-sohyang-kimkitae-daejeon-20261121 — 티켓링크 66131 / NOL 26014572: 11/21(토) 13시 충남대 정심화홀 일치. 지난 일반예매 문장 시제 교정
- B-3 링크: 8건 source/image/예매 URL 16개 접속 — 전부 200. ticket.yes24.com/Perf/60203·59886은 봇매니저 차단 페이지로 리다이렉트 — 봇 차단으로 판단, 죽은 링크로 단정 안 함

**남은 것**: 트랙 A 대기 없음(sjf 건은 위 구조 문제). 트랙 B 다음 순번: ko-binyeseo-gift-seoul-20261227, ko-namjin-60th-chilgok-20261206, ko-vos-2nd-reunion-cheonan-20261218, ko-kimjungmin-jeongminihyeong-seoul-20261225, ko-vos-2nd-reunion-gyeongsan-20261226, ko-soran-layering-seoul-20261121 등 오래된 순. 지난 회차 이월분(고경표 팬미팅 publisher 원문 확인) 미처리
**리서처 참고(추가 안 함)**: '소향 X 김기태 THE GREATEST : 전율' NOL에 서울(26015730)·전주·춘천·원주·군산·대구·울산·목포·부산 회차가 별도 상품으로 있음 — 미등록 회차 여부 확인 권장. 김장훈 '다시 날다' 부산(26013504)·창원(26013424) 회차도 확인 권장

---

## 2026-11-16 · ja

로테이션상 ja가 가장 오래된 점검일(2026-11-06)이라 선택. 대상 창: 2026-09-17 ~ 2027-01-15(오늘 ±60일), 창 안 항목 155건(끝난 것 77 / 예정 78). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-11-16). push 전 `validate-data.mjs` 통과(기존 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-16`.

**트랙 A (졸업 처리) — 18건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 15건(§7대로 플래그 false + 예매 URL·datetime 6개 필드 null): ja-kobayashi-watashi-tobutame-20261025(11/8 도쿄까지 종료), ja-koji-yamamoto-50th-tokyo-20261031, ja-babymonster-choom-japan-kyocera-20260922, ja-motoharu-sano-in-and-out-tokyo-20261105, ja-flumpool-kokokaranouta-shibuya-20261107(`general_sale=true` 잔존), ja-punk-rock-connection-2026-20261107(`general_sale=true` 잔존), ja-wiener-philharmoniker-week-japan-2026-20261107(11/12 종료), ja-kai-yoshihiro-homecoming-tour-haneda-20261108, ja-xaosx-888-the-real-clap-20261109, ja-jason-mraz-japan-2026-tokyo-20261110, ja-jumadiba-kibarashi-oneman-tokyo-20261111, ja-kirara-japan-2026-20261112, ja-aklo-zorn-a2z-2026-20261113, ja-band-maid-world-tour-final-20261113(11/14 종료), ja-tokunaga-hideaki-covers-and-best-tokyo-20261114
- 위 중 description 시제도 교정(새 사실 추가 없음, 출연은 "発表されていた/組まれた"로 실제 진행 단정 회피): kobayashi, flumpool, punk-rock-connection, kai-yoshihiro, xaosx, jason-mraz, jumadiba, kirara, aklo-zorn, band-maid
- A-4 description 시제만 3건: ja-bikn-shibuya-2026-20261108("（予定）" 시각은 "告知時点の予定"으로 표기), ja-genjibu-lovereason-free-live-20261111, ja-takahata-mitsuki-im-all-yours-20261111(music_release — 구매 링크 없음, 시제만)
- A-3: ja-post-malone-2026-20261006 approx=true 유지(연기·振替 미정)
- 의도적 제외(투어 잔여 일정 진행 중): nightmare-tour(~11/22), yonezu-kenshi-ghost(~12/17), jo0ji-ikari-tour(~12/19), abc-z·snowman·number-i·yoasobi·ryokushaka 등 지난 회차와 동일

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- ja-hinatazaka46-hinakuri-2026-kobe-20261121 — 공식 스페셜 사이트: 11/21~23 神戸ワールド記念ホール 開場16:00/開演17:30, 兵庫 일반판매 11/14 12:00~. `presale=false`/`general_sale=true`/`general_sale_datetime`/`release_time 17:30` 추가, 문장 시제 교정
- ja-silica-gel-ballad-of-you-20261121 — e+ 상세: 11/21 O-EAST 開場18:00/開演19:00, 抽選 7/18 18:00~, 一般 9/25 18:00~11/20 18:00(현재 予定枚数終了). `presale=false`, e+ URL을 `general_sale_url`로 이동, 일반 datetime·`release_time` 추가, 시제 교정
- ja-second-backer-final-sendai-20261122 — チケットぴあ: 11/22 仙台MACANA 유지(一般 予定枚数終了). `presale=false`, 시제 교정. source_url(fanpla 뉴스)은 "詳細は後日発表" 시점 기사지만 생존이라 유지
- ja-nntt-peter-grimes-20261123 — 新国立劇場 공식: 11/23~12/5 5회 14:00 일치. 변경 없음
- ja-tyondai-braxton-japan-tour-20261124 — CDJournal: 11/24 草月ホール 18:00/19:00 일치. 변경 없음
- ja-ego-wrappin-phantom-of-love-20261125 — Billboard JAPAN(9/8): 11/25 발매 일치, 연기 공지 없음. 변경 없음
- ja-martha-argerich-akikos-piano-20261125 — KAJIMOTO 11/16 공지 "曲順変更と曲目・出演者追加": Day1 曲順 변경, ドビュッシー「小組曲」全曲. 문장에 1줄 추가, 지난 선예매 `presale=false`(필드 플래그 없음→false)
- ja-queens-of-the-stone-age-2026-20261125 — 크리에이티브맨 공식: 도쿄 SOLD OUT(10/26), 名古屋 19:00·大阪 18:00 발매 중. `release_time 19:00`, 시제 교정+매진 사실 추가
- B-3 링크: source/image/예매 URL 17개 접속 — 15개 200. kajimotomusic.com 첫 시도 000 → 재시도 200(정상). l-tike.com(QOTSA general_sale_url)은 2회 모두 연결 실패 — 지난 회차와 같은 환경 문제로 판단, 유지

**남은 것**: 트랙 A 대기 없음(투어 진행 중 항목은 투어 종료 후). 트랙 B 다음 순번: ja-psychic-fes-2026-20261128, ja-two-door-cinema-club-2026-20261130, ja-martha-argerich-chopin-and-his-asia-20261201(11/16 曲目·出演者追加 공지 반영 필요), ja-moonriders-winter-super-moon-20261201, ja-number-i-no3-osaka-20261202부터
**운영자/리서처 참고(추가 안 함)**: ① ja-hinatazaka46-hinakuri-2026-kobe-20261121는 3일 공연인데 `festival_days`가 없어 11/22부터 종료 판정됨. ② 설명 복사 묶음(스카파라 5건, Broken Social Scene 2건) 여전. ③ 신규 미등록 공연 발견 없음

---

## 2026-11-13 · en

로테이션상 en이 가장 오래된 점검일(2026-11-04)이라 선택. 대상 창: 2026-09-14 ~ 2027-01-12(오늘 ±60일), 창 안 항목 221건(끝난 것 139 / 예정 82). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-11-13). push 전 `validate-data.mjs` 통과(기존 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-13`.

**트랙 A (졸업 처리) — 14건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 11건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null) + 해당 공연 문장만 과거형(투어 잔여 일정 서술은 유지, 새 사실 추가 없음 — 출연·연주 내용은 "was billed / were set to"로, 실제 진행 단정 안 함): en-pentatonix-christmas-in-the-city-tacoma-20261105, en-usher-chris-brown-rb-tour-atlanta-20261105, en-quadeca-life-1-tour-seattle-20261106, en-jimmy-eat-world-the-format-hollywood-bowl-20261107, en-kgma-2026-20261107(11/8 종료, `general_sale=true` 잔존), en-mcr-black-parade-2026-incheon-20261107(`general_sale=true` 잔존), en-olivia-rodrigo-unraveled-tour-philadelphia-20261107, en-allison-russell-hour-of-chaos-seattle-20261111, en-steve-lacy-oh-yeah-morrison-20261111, en-park-jinyoung-code-seoul-20261107, en-max-changmin-resonance-seoul-20261106(`presale`만 false, "should watch for resale notices" 권유 문장 → 2027 아시아 일정 서술로 축약)
- A-4 description 시제만 2건: en-stand-up-for-heroes-2026-new-york-20261109, en-day6-5th-fanmeeting-incheon-20261023
- 부분 처리 1건: en-dave-matthews-band-fall-tour-new-york-20261112 — release_date 11/12라 코드상 종료지만 MSG 둘째 날(11/13)이 오늘이라 일반예매 필드는 남김. 지난 `presale=true`만 false, "run opens November 4"→"opened". 다음 회차에 일반예매 정리 필요
- A-3: en-post-malone-big-stadium-seoul-20261002 approx=true 유지(연기·새 날짜 미발표)
- 오탐(손대지 않음): phoebe-bridgers·audrey-hobert·rush-houston·schoolboy-q·sugarland·nice-as-fuck-pasadena(투어·기념 서술의 현재형), nexz("will-call")

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- en-jake-bugg-alamo-20261113 — BroadwayWorld·Yorkshire Evening Post 등: 11/13 Thirty Tigers 발매 일치. 변경 없음(오늘 발매라 시제 유지)
- en-camp-flog-gnaw-carnival-2026-20261114 — 공식 festival-info: 11/14·15 양일, 정오 개장·23시 통금. 취소 없음. 변경 없음(아래 참고)
- en-jorja-smith-what-are-the-odds-los-angeles-20261114 — Pollstar 원문 생존, 취소 공지 없음. 변경 없음(20:00 시작은 리셀 사이트만 확인돼 미기입)
- en-oso-oso-exchange-of-information-los-angeles-20261115 — Scene Point Blank·Consequence: 11/15 Teragram 유지. 변경 없음
- en-rush-fifty-something-pittsburgh-20261115 — rush.com 공식·JamBase: 11/15 PPG Paints Arena 유지. 변경 없음
- en-silverstein-story-of-the-year-camp-screamo-2-seattle-20261116 — Blabbermouth·Showbox: 11/16 Showbox SoDo 유지. "general on-sale is July 31"→"was" 시제만
- en-usher-chris-brown-rb-tour-los-angeles-20261116 — SoFi 공식 이벤트 페이지(chris-brown-usher-november-16) 존재, 취소 없음. 변경 없음
- en-lindsey-stirling-snow-waltz-hollywood-20261118 — Hard Rock 공식 뉴스룸: 11/18(수) 19:00. `release_time` 19:00 추가
- B-3 링크: 8건 source/image/예매 URL 14개 접속 — 12개 200. sofistadium 뉴스 406(지난 회차와 동일, 봇 차단), axs.com Camp Flog Gnaw 403 재시도 동일 — 봇 차단으로 판단, 죽은 링크로 단정 안 함

**남은 것**: Dave Matthews MSG 일반예매 정리(다음 회차). 트랙 B 다음 순번: en-jamila-woods-10-years-of-heavn-portland-20261119, en-katseye-wildworld-tour-oakland-20261119, en-down-volume-v-20261120, en-katseye-wildworld-tour-los-angeles-20261121, en-syd-beard-tour-atlanta-20261124, en-nia-archives-emotional-world-tour-london-20261126부터
**운영자/리서처 참고(추가 안 함)**: ① en-camp-flog-gnaw-carnival-2026-20261114는 2일 행사인데 `festival_days`가 없어 11/15에 "끝난 공연"으로 표시됨 — 일자별 라인업 확인 후 `festival_days` 보강 권장(점검 루틴은 라인업 분배 미확인이라 손대지 않음). 같은 이유로 2일 이상 단일 항목(DMB MSG, Olivia Rodrigo 필라델피아 등)도 릴리스일 기준 조기 종료 판정. ② Jonas Brothers 4건 설명 복사 묶음 여전. ③ 신규 미등록 공연 발견 없음

---

## 2026-11-09 · ko

로테이션상 ko가 가장 오래된 점검일(2026-11-02)이라 선택. 대상 창: 2026-09-10 ~ 2027-01-08(오늘 ±60일), 창 안 항목 173건(끝난 것 107 / 예정 66). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-11-09). push 전 `validate-data.mjs` 통과(기존 en/ja 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-09`.

**트랙 A (졸업 처리) — 14건**
- A-1/A-2 끝난 공연(11/6~11/8)의 예매 필드·플래그 정리 + description 과거형 9건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null, 시제만 교정 — 새 사실 추가 없음): ko-ko1keyz-1st-fanmeeting-seoul-20261107, ko-choiyuree-stay-busan-20261107, ko-regallily-dawn-seoul-20261107, ko-asean-korea-music-festival-round-incheon-20261107("라인업은 아직 공개되지 않았다"→"등록 시점까지 공개되지 않았다"), ko-nobrain-still-noisy-vol2-seoul-20261106(게스트 문장은 "오르는 구성의 공연이었다" — 실제 출연 단정 안 함), ko-mintfesta-vol88-20261108, ko-jinyoung-code-seoul-20261107(아시아 투어 잔여 일정 문장 유지), ko-kgma-2026-20261107("순차 공개할 예정이다"→"계획이었다"), ko-bol4-red-square-seoul-20261107
- 9월 종료 항목의 지난 예매 일시(datetime) 잔존 null 처리 5건(URL은 이미 정리돼 A-1에 안 걸리던 것): ko-johnpark-break-seoul-20260911, ko-isul-live-festival-2026-20260912, ko-wayv-born-this-way-seoul-20260912, ko-chomingyu-mono-drama-sweet-escape-seoul-20260919, ko-kimyongbin-serenade-seoul-20260919([취소됨] 표기 유지)
- A-3: ko-postmalone-big-stadium-tour-seoul-20261002 approx=true 유지(연기·새 날짜 미발표 — 예매 일시도 손대지 않음)
- 확인 후 손대지 않음: edc·okf·persona·youngtak·jarasum·lisa·oneus·triples·ryusujeong·riize의 "예정/진행된다" 매치는 과거 맥락("~할 예정이었다") 또는 사실상 미래 일정 서술 — 지난 회차 판단과 동일

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 4건 → 2026-09-24/28 확인분 순)
- ko-leeseungchul-the-voice-incheon-20261212 — NOL 26011556: 12/12 인스파이어 아레나, 판매 상태 정상, 러닝타임 120분. 변경 없음
- ko-kwonjinah-this-winter-daegu-20261212 / ko-kwonjinah-this-winter-busan-20261225 — NOL 26013115·26013067: 12/12~13 엑스코 오디토리움, 12/25~26 KBS부산홀 유지. 선예매 마감(9/22 23:59) 지나 `presale=false`, 지난 예매 문장 시제 교정
- ko-mumyeongjeonseol-busan-encore-20261231 — NOL 26011605(부산앵콜, 벡스코 오디토리움, 12/31 회차 포함) 생존. B-4로 `general_sale_url` 보강
- ko-kimfeel-journey-concert-seoul-20261114 — NOL 26012915: 11/14~15 블루스퀘어 우리WON뱅킹홀 유지. "10월 29일 발매하는 정규 2집"→"발매한"(발매일 경과)
- ko-dynamicduo-once-in-a-while-busan-20261212 / -daejeon-20261219 — NOL 26013663·26013730: 12/12 KBS부산홀, 12/19 충남대 정심화홀 유지. 지난 일반예매 문장 시제 교정
- ko-zazenboys-matsuri-session-seoul-20261206 — 취소·연기 공지 검색 결과 없음. 변경 없음
- B-3 링크: 8건 source/image/예매 URL 17개 접속 — 전부 200(인터파크 goods는 NOL로 리다이렉트). ticket.yes24.com/Perf/59963은 봇매니저 차단 페이지로 리다이렉트 — 봇 차단으로 판단, 죽은 링크로 단정 안 함

**남은 것**: 트랙 A 대기 없음. 지난 회차 이월분(고경표 팬미팅 publisher 원문 확인) 미처리. 트랙 B 다음 순번: ko-mulasakiima-purple-shelter-seoul-20261212, ko-penthouse-neon-garden-seoul-20261219, ko-the-greatest-sohyang-kimkitae-goyang-20261212, ko-johangjo-saenggak-goyang-20261212, ko-kimjanghoon-dasinalda-goyang-20261213, ko-yuhki-kuramoto-peacefully-gimhae-20261215 등 오래된 순
**리서처 참고(추가 안 함)**: 무명전설 NOL 26011605에 부산앵콜 외 회차(안동·광주·수원 등, ~2027-01-23)가 묶여 있음 — 미등록 회차 여부 확인 권장. 다이나믹 듀오 서울(11/27~29 올림픽홀, NOL 26013810) 등록 여부 확인 권장

---

## 2026-11-06 · ja

로테이션상 ja가 가장 오래된 점검일(2026-10-30)이라 선택. 대상 창: 2026-09-07 ~ 2027-01-05(오늘 ±60일), 창 안 항목 156건(끝난 것 75 / 예정 81). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-11-06). push 전 `validate-data.mjs` 통과(기존 설명 복사 묶음 경고만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-06`.

**트랙 A (졸업 처리) — 5건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 2건(§7대로 플래그 false + 예매 URL·datetime null) + 시제: ja-festival-de-frue-2026-20261031(10/31~11/1 종료, `general_sale=true`·shop URL 잔존, "開かれる/行われる"→과거형), ja-bimi-live-galley-tour-2026-tokyo-20261103(l-tike URL 잔존, "行う/となる/見込み"→과거형, 11/14·11/22 잔여 일정 서술은 유지)
- A-4 description 시제만 3건(새 사실 추가 없음): ja-ann-and-me-ann-album-20261104(music_release, "リリースされる"→"された", 11/7 투어 시작 서술은 유지), ja-hana-born-to-bloom-budokan-20261031, ja-koji-yamamoto-50th-tokyo-20261031
- A-3: 창 안 끝난 항목 중 approx=true는 ja-post-malone-2026-20261006 1건 — 연기·振替 미정이라 유지
- 의도적 제외(투어 잔여 일정 진행 중): jo0ji-ikari-tour(~12/19), abc-z-way-of-love-tour(~11/24), snowman-dome-tour-sapporo(~2027/1), number-i-no3-sapporo, yoasobi-chowakusei, nightmare-tour, ryokushaka-arena-tour, kobayashi-watashi-tobutame(11/8 도쿄 남음). "初となる" 등 시제 무관 "となる" 오탐 다수는 손대지 않음

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순. ウィーン・フィル 4건은 10/30 확인분이라 건너뜀)
- ja-yonezu-kenshi-ghost-2026-20261106 — 공식(reissuerecords, 10/6 업데이트 URL로 리다이렉트): 11/6 長野ビッグハット 17:00/18:30 유지, 공식 리세일 진행 중. 지난 当選発表 문장 시제 교정(10/23·10/30 로그 미처리분 해소)
- ja-flumpool-kokokaranouta-shibuya-20261107 — 공식 Live 페이지: 11/7 게스트 3인·17:00/18:00 일치, 10/31부터 ぴあ 추가 판매. 변경 없음
- ja-aklo-zorn-a2z-2026-20261113 — ZORN FC 공지: 11/13 東京ガーデンシアター 18:00/19:00, FC 抽選 7/30 21:00~8/16 23:59. `presale=false` + 선예매 기간 datetime 추가, 시제 교정
- ja-band-maid-world-tour-final-20261113 — 공식(11/6 갱신): 11/13 OPEN 16:30(NEK! 출연으로 30분 앞당김)/START 18:00, 일반발매 10/24 12:00 ローチケ·e+·ぴあ, 11/14는 매진·생중계 결정. `presale=false`, `general_sale=true`, `general_sale_datetime`·`general_sale_url`(공식 페이지 기재 l-tike) 추가, 문장 시제 교정
- ja-tokunaga-hideaki-covers-and-best-tokyo-20261114 — 컬럼비아 공식: 11/14 東京国際フォーラム A 16:00/17:00 일치. 일반발매(9/26) 시작돼 `general_sale=true`, 시제 교정
- ja-red-bull-symphonic-awich-20261117 — PR TIMES 공식 릴리스: 11/17 오사카~11/27 요코하마 4공연 일치. 변경 없음
- ja-hotsquall-full-power-oneman-20261120 — 공식: 11/20 渋谷THE GAME 18:30/19:15, 일반발매 9/20 12:00 e+. `presale=false`/`general_sale=true`/`general_sale_datetime` 추가, 문장 보강(확인된 일반발매일만)
- ja-5-seconds-of-summer-2026-20261121 — 크리에이티브맨 공식(10/23 공지): 11/21 공연 진행, 11/22 추가 공연 판매 중. 변경 없음
- B-3 링크: 8건 source/예매 URL 12개 접속 — 11개 200(reissuerecords·pia는 리다이렉트로 정상 도착). l-tike.com 2개(bandmaid·bimi)는 이 환경에서 연결 자체 실패(000), 재시도 동일 → 접속 환경 문제로 판단, 죽은 링크로 단정 안 함(bandmaid는 공식 사이트가 같은 URL 안내)

**남은 것**: 트랙 A 대기 없음. 트랙 B 다음 순번: ja-hinatazaka46-hinakuri-2026-kobe-20261121, ja-silica-gel-ballad-of-you-20261121, ja-second-backer-final-sendai-20261122, ja-nntt-peter-grimes-20261123, ja-tyondai-braxton-japan-tour-20261124부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. 설명 복사 묶음(ウィーン・フィル 3건, 宮本浩次 10건 등) 여전 — 리서처 몫

---

## 2026-11-04 · en

로테이션상 en이 가장 오래된 점검일(2026-10-28)이라 선택. 대상 창: 2026-09-05 ~ 2027-01-03(오늘 ±60일), 창 안 항목 225건(끝난 것 134 / 예정 91). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-11-04). push 전 `validate-data.mjs` 통과(설명 복사 오류 없음, 기존 경고 묶음만). 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-04`.

**트랙 A (졸업 처리) — 15건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 10건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null) + 해당 공연 문장만 과거형(투어 잔여 일정 서술은 유지, 새 사실 추가 없음): en-bryan-adams-bare-bones-las-vegas-20261028(11/1 종료), en-flow-naruto-the-rock-seoul-20261028, en-orville-peck-man-turned-mule-sacramento-20261028, en-nice-as-fuck-10th-anniversary-brooklyn-20261029(`general_sale=true` 잔존), en-jeonghan-x-joshua-journey-into-dreaming-incheon-20261030(11/1 종료), en-the-faint-fall-tour-springfield-20261030, en-kim-jae-hwan-yeobaek-seoul-20261031, en-nujabes-metaphorical-ensemble-seoul-20261031(출연진 문장은 "was billed to be performed by"로 — 실제 출연 단정 안 함), en-usher-chris-brown-rb-tour-indianapolis-20261031(취소 항목, `general_sale_datetime` 잔존 정리 + "was to make"), en-fuerza-regida-this-is-our-dream-morrison-20261102
- A-4 description 시제만 5건: en-beyond-the-music-2026-salford-20261007, en-grand-mint-festival-2026-20261017, en-jannabi-kspo-dome-seoul-20261023, en-lee-seung-gi-gisungjeon-rak-seoul-20261023, en-taemin-liminal-crypto-com-arena-20261015 ("returns/plays" → 과거형)
- A-3: en-post-malone-big-stadium-seoul-20261002 approx=true 유지(연기·새 날짜 미발표)
- 오탐(손대지 않음): "was scheduled to …" 이미 과거형 16건, day6("The title plays on"), audrey-hobert(ACL 언급), fontaines-dc/lisa/thao(music_release, 앨범 서술), phoebe-bridgers·nice-as-fuck-pasadena(오프닝 게스트)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- en-usher-chris-brown-rb-tour-atlanta-20261105 — Complex 10/10·HollywoodLife 10/12: 취소는 10월 4건뿐, 11/5부터 Atlanta 5연전으로 재개. MBS 공식 페이지 11/5·6·8·10·11 일치(11/7→11/6 이동). 변경 없음
- en-quadeca-life-1-tour-seattle-20261106 — AXS·Songkick 11/6 Showbox 유지, 취소 없음. "opens October 10" → "opened" 시제만
- en-jimmy-eat-world-the-format-hollywood-bowl-20261107 — Hollywood Bowl 공식: 11/7 19:00(게이트 17:30). `release_time` 19:00 추가
- en-olivia-rodrigo-unraveled-tour-philadelphia-20261107 — PhillyVoice·Songkick 11/7·8 Xfinity Mobile Arena 유지. 변경 없음
- en-stand-up-for-heroes-2026-new-york-20261109 — NME·AP(8/25): 11/9 David Geffen Hall, 라인업 일치. 변경 없음
- en-allison-russell-hour-of-chaos-seattle-20261111 — Showbox 공식: 11/11 도어 19:00·공연 20:00, 21+. `release_time` 20:00 추가
- en-steve-lacy-oh-yeah-morrison-20261111 — Complex: 11/11 Red Rocks, 9/27 Minneapolis~11/30 Vancouver 일치. "opens" → "opened" 시제만
- en-dave-matthews-band-fall-tour-new-york-20261112 — MSG 공식: 11/12·13 19:30. 지난 예매 문장 시제 교정("is already under way / go on sale" → "ran first / went on sale")
- B-3 링크: 8건 source/image/예매 URL 16개 접속 — 12개 200. sofistadium 뉴스·xfinitymobilearena 406, Ticketmaster event 페이지 2개 401 — 봇 차단으로 판단(같은 사실을 공식 공연장 페이지·기사로 확인), 죽은 링크로 단정 안 함

**남은 것**: 트랙 A 대기 없음. 트랙 B 다음 순번: en-usher-chris-brown-rb-tour-los-angeles-20261116, en-jake-bugg-alamo-20261113, en-camp-flog-gnaw-carnival-2026-20261114, en-jorja-smith-what-are-the-odds-los-angeles-20261114, en-oso-oso-exchange-of-information-los-angeles-20261115, en-rush-fifty-something-pittsburgh-20261115부터
**운영자/리서처 참고(추가 안 함)**: ① Fuerza Regida Red Rocks 등 지난 회차 참고사항 변동 없음. ② Jonas Brothers 4건 설명 복사 묶음 여전. ③ 신규 미등록 공연 발견 없음

---

## 2026-11-02 · ko

로테이션상 ko가 가장 오래된 점검일(2026-10-26)이라 선택. 대상 창: 2026-09-03 ~ 2027-01-01(오늘 ±60일), 창 안 항목 187건(끝난 것 114 / 예정 73). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-11-02). push 전 `validate-data.mjs` 통과. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-11-02`.

**트랙 A (졸업 처리) — 12건**
- A-1/A-2 끝난 공연(10/26~11/1)의 예매 필드·플래그 정리 + description 과거형 8건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null, 시제만 교정 — 새 사실 추가 없음): ko-israel-newbreed-seoul-20261027, ko-flow-naruto-the-rock-seoul-20261028, ko-jeonghan-joshua-journey-into-dreaming-incheon-20261030(11/1 마지막 회차 종료), ko-kimjaehwan-yeoback-seoul-20261031(11/1 종료), ko-nujabes-metaphorical-ensemble-seoul-20261031(출연진 문장은 "맡는 구성이었다"로 — 실제 출연 여부 단정 안 함), ko-yoonmarch-mrch-symbiosis-seoul-20261031(11/1 종료), ko-janghanbyeol-the-star-is-born-seoul-20261031, ko-bensonboone-wanted-man-tour-seoul-20261026(`general_sale=true` 잔존)
- A-4 description 시제만 4건: ko-verivery-give-me-five-seoul-20261003(지난 회차 이월분, 해외 투어 잔여 일정 문장은 유지), ko-lisa-press-play-20261023(이월분, 11월 라스베이거스 레지던시 문장은 미래라 유지), ko-kimfeel-journey-20261029("끌어올릴 예정이다"→"계획이었다"), ko-riize-prologue-single-20261026("연말까지 활동" 문장 유지) — music_release 구매 링크 미변경
- 확인 후 손대지 않음: ko-triples-love-and-pop-pt2-20261020(남은 미래 문장은 2027년 1월 3부 — 사실상 미래), ko-roykim-cry-out-loud-20261006(11/21~22 콘서트 미래). 지난 회차 이월 후보 plave·oneus·ryusujeong 시제, 8~9월 공연 예매 필드 잔존 후보는 이번 스캔에서 A-1/A-4 조건에 걸리지 않음(이미 정리됨)
- A-3: ko-postmalone-big-stadium-tour-seoul-20261002 approx=true 유지(연기·새 날짜 미발표)

**트랙 B (임박 점검) — 8건 확인** (`updated_at` 없는 항목, 공연일 가까운 순)
- ko-choiyuree-stay-busan-20261107 / ko-choiyuree-stay-daegu-20261114 — NOL 상품 페이지 생존·일정 유지, 취소 공지 없음. 변경 없음
- ko-wonderlivet-2026-20261120 — 일간스포츠 9/30·iMBC 타임테이블 기사: 11/20~22 킨텍스 제2전시장, 매일 정오 시작, 헤드라이너 동일, 취소 공지 없음. 변경 없음
- ko-kokyungpyo-kyungpyo-night-seoul-20261121 — 스타뉴스 10/26: 11/21 오후 2시·6시 2회, 10/26 오후 7시 티켓링크 선예매. `release_time` 14:00, 회차·예매 문장 반영("추후 공지" 문장 교체). 단일 출처(영문 AI 번역판)라 예매 URL·주최사는 미변경 — 기사에 소속사가 'CJ ENM Company'로 나와 기존 publisher(유니온픽처스)와 다름, 다음 회차 원문 확인 필요
- ko-mumyeongjeonseol-daegu-encore-20261121 — NOL 26010589: 11/21 13:00·18:00 엑스코 5층 컨벤션홀, 120분 유지. B-4로 `general_sale_url` 보강
- ko-kanaboon-critical-hit-parade-seoul-20261205 — 세계일보 8/5·스타뉴스: 12/5 예스24 라이브홀 유지. 시작 시각·예매처 확인 실패 — 그대로 둠
- ko-mumyeongjeonseol-incheon-20261205 / ko-kimjanghoon-dasinalda-seoul-20261205 — NOL 상품 페이지 생존·일정 유지. 변경 없음
- B-3 링크: 8건 source/image/예매 URL 13개 접속 — 12개 200(인터파크 goods는 NOL로 리다이렉트). ticket.yes24.com/Perf/59840은 봇매니저 차단 페이지로 리다이렉트 — 봇 차단으로 판단, 죽은 링크로 단정 안 함

**남은 것**: 트랙 A 대기 없음. 고경표 팬미팅 publisher 원문 확인. 트랙 B 다음 순번: ko-kwonjinah-this-winter-daegu-20261212, ko-leeseungchul-the-voice-incheon-20261212, ko-kwonjinah-this-winter-busan-20261225, ko-mumyeongjeonseol-busan-encore-20261231(updated_at 없음) → 이후 ko-nobrain-still-noisy-vol2-seoul-20261106 등 오래된 순
**리서처 참고(추가 안 함)**: 김장훈 '다시 날다' 부산·창원 회차(NOL 26013504·26013424) 미등록 여부 확인 권장

---

## 2026-10-30 · ja

로테이션상 ja가 가장 오래된 점검일(2026-10-23)이라 선택. 대상 창: 2026-08-31 ~ 2026-12-29(오늘 ±60일), 창 안 항목 164건(끝난 것 76 / 예정 88). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-10-30). push 전 `validate-data.mjs` 통과. 고친 항목·트랙 B 확인 항목은 `updated_at=2026-10-30` — 단 설명 복사 묶음(ENDRECHERI 横浜 2건, ウィーン・フィル 4건)은 `updated_at`을 오늘로 올리면 validate가 오류를 내서 기존 값 유지.

**트랙 A (졸업 처리) — 11건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 6건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null): ja-peter-gallway-sahashi-full-circle-20261010(10/29 BLUES ALLEY 피날레로 투어 종료, +시제 "回る/迎える"→과거형), ja-ovall-glimmer-tour-osaka-20261029(+"発売される"→"発売された", 11/27까지 투어 잔여 서술은 유지), ja-endrecheri-billboard-live-tour-2026-yokohama-20261013 / -20261014(`general_sale=true` 잔존 해제, +"行われる"→"行われた"), ja-scaffold-3-tokyo-20261013 / ja-scaffold-3-osaka-20261015(e+ URL 잔존)
- A-4 description 시제만 5건(새 사실 추가 없음): ja-kismyft2-kis-scene-20261028(music_release, 링크 없음), ja-mwam-firestarter-single-20261028(12월 투어 서술은 유지), ja-yes-mama-ok-revisionary-live-20261024, ja-sakanaction-toumei-glion-arena-kobe-20260929 / ja-sakanaction-toumei-budokan-20260908("組まれている/ソールドアウトとなっている"→과거형 — 2026 레그 10/4 종료)
- A-3: 창 안 끝난 항목 중 approx=true는 여전히 ja-post-malone-2026-20261006 1건 — 연기·振替 미정이라 유지
- 의도적 제외(투어 잔여 일정 진행 중이라 예매 정보 유효): nightmare-tour(~11/22), ryokushaka-arena-tour(~12/6), number-i-no3-sapporo(~2027/1), yoasobi-chowakusei(~12/6), kobayashi-watashi-tobutame(11/8 도쿄 남음). babymonster-kyocera는 선예매 마감일이 있어 A-1 조건 비해당

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목. 10/23에 확인한 7건은 건너뜀)
- ja-punk-rock-connection-2026-20261107 — CDJournal 9/1: 11/7 고円寺 6개 회장, 開場11:00/開演12:00, e+ 발매. 취소 공지 없음. `release_time` 12:00 추가, 회장명 오기 "氣楽"→"喜楽" 교정
- ja-wiener-philharmoniker-week-japan-2026-20261107 / -1108 / -1109 / -1112 — 산토리홀 공연 상세(11/12 19:00 브루크너 8번 하스판, 시리즈 11/7·8 16:00, 11/9 19:00) 일치, 변경 공지 없음. 변경 없음
- ja-kai-yoshihiro-homecoming-tour-haneda-20261108 — 공식 kaisurf.com: 11/8 Zepp Haneda 16:00/17:00 유지, "ALL TICKETS SOLD OUT". 설명에 "全公演完売" 한 문장 추가
- ja-xaosx-888-the-real-clap-20261109 — 크리에이티브맨 공식: 11/9 KT Zepp Yokohama 2회 공연 유지, 선행 9/23~29 종료·일반 10/17 발매. `presale=false`/`general_sale=true`, 예매 문장 시제 교정
- ja-takahata-mitsuki-im-all-yours-20261111 — Real Sound 9/10 트랙리스트 공개(11/11 발매·9곡) 일치. "収録予定"→"収録する", 지난 선행 배신(8/21) 시제 교정
- B-3 링크: 8건 source/image/예매 URL 7종 실제 접속 — 6개 200. suntory.co.jp wphweek2026 특설 페이지만 403(UA 바꿔 재시도해도 동일, 같은 사이트 공연 상세 페이지는 정상) → 봇 차단으로 판단, 죽은 링크로 단정 안 함

**남은 것**: ENDRECHERI 横浜 2건·ウィーン・フィル 4건·Scaffold 설명 복사 정리(리서처 몫). 트랙 B 다음 순번: ja-aklo-zorn-a2z-2026-20261113, ja-band-maid-world-tour-final-20261113, ja-tokunaga-hideaki-covers-and-best-tokyo-20261114, ja-endrecheri-billboard-live-tour-2026-osaka-20261116부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. 10/23 로그의 yonezu-kenshi 지난 抽選 일정 문장 시제 정리는 여전히 미처리(예정 공연)

---

## 2026-10-28 · en

로테이션상 en이 가장 오래된 점검일(2026-10-21)이라 선택. 대상 창: 2026-08-29 ~ 2026-12-27(오늘 ±60일). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-10-28). push 전 `validate-data.mjs` 통과. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-10-28`.

**트랙 A (졸업 처리) — 18건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 12건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null) + 해당 공연 문장만 과거형(투어 잔여 일정 서술은 현재형 유지, 새 사실 추가 없음): en-kenny-g-live-in-seoul-20261020 / -20261021(지난 회차 이월), en-jonas-brothers-burning-up-all-over-again-rosemont-20261022, en-jay-z-30th-anniversary-los-angeles-20261023(10/23·24 종료), en-lucy-island-encore-seoul-20261023(10/23~25 종료), en-jodeci-forever-my-lady-35th-san-francisco-20261024, en-katseye-wildworld-tour-belmont-park-20261024, en-kim-ji-won-wonederland-seoul-20261024(10/24·25 종료), en-oneus-full-moon-seoul-20261024 / -20261025, en-tame-impala-deadbeat-perth-20261024(10/24·25 종료), en-benson-boone-wanted-man-seoul-20261026
- ⚠ Jonas Rosemont는 시제만 고치자 Philadelphia와 75% 설명 복사 오류 → 지난 회차 Indianapolis처럼 **기존 문장의 사실만으로 재구성**(같은 투어 다른 건과 1~3%), "Deleasa joins" 문법 오류도 함께 해소
- A-4 description 시제만 6건: en-riize-prologue-single-20261026(music_release, 링크 미변경), en-hwang-minhyun-peach-blossom-seoul-20261016, en-oso-oso-exchange-of-information-allston-20261007, en-fcukers-fall-tour-grand-rapids-20260901, en-silvana-estrada-suaves-lluvias-portland-20260903, en-lupe-fiasco-back-to-basics-cleveland-20260910 ("opens" → "opened")
- A-3: en-post-malone-big-stadium-seoul-20261002 approx=true 유지(연기·새 날짜 미발표)
- 오탐: phoebe-bridgers(Alex G "opens" = 오프닝 게스트), nice-as-fuck-pasadena(DJ "opens every date"), the-avalanches·nexz(이미 과거형, "will"은 앨범명·will-call)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- ⚠ **en-usher-chris-brown-rb-tour-indianapolis-20261031 — 취소 확인** → `[Cancelled]` 표기 + 취소·자동 환불 문장 추가, `general_sale=false`·`general_sale_url=null`. 근거: theGrio 10/12(Baltimore 10/17·Cincinnati 10/24·Columbia 10/29·Indianapolis 10/31 4건 취소, 프로모터 "투어 인원 건강" 사유), Lucas Oil Stadium 이벤트 페이지 취소·14~21일 자동 환불 공지
- en-bryan-adams-bare-bones-las-vegas-20261028 — 10/28~11/1 5회 Encore Theater 유지(FOX5 8/4). `release_time` 20:00 추가
- en-orville-peck-man-turned-mule-sacramento-20261028 — Pollstar: 10/28 Channel 24 개막, 19회, 11/22 Huntington 종료 일치. 취소 보도 없음(검색되는 취소 기사는 2023년 건). 변경 없음
- en-nice-as-fuck-10th-anniversary-brooklyn-20261029 — mxdwn 9/10 투어 목록 마지막 날 10/29 Xanadu Roller Arts 일치. 변경 없음
- en-thao-show-me-20261030 — 10/30 Kill Rock Stars 발매 유지(Stereogum·mxdwn·레코드숍 예약). 변경 없음
- en-the-faint-fall-tour-springfield-20261030 — 10/30 The Regency Live 유지(Consequence·예매 리스팅). 지난 예매 문장 시제 교정("go on sale" → "went on sale")
- en-fuerza-regida-this-is-our-dream-morrison-20261102 — Remezcla 2nd leg 10일정, 마지막 11/2 Red Rocks 일치. 변경 없음
- en-pentatonix-christmas-in-the-city-tacoma-20261105 — TicketNews: 11/5 Tacoma Dome 개막, 28회 일치. 변경 없음
- B-3 링크: 8건 source/image/예매 URL 16개 실제 접속 — 13개 200. orvillepeck.com/tour 403, jambase 기사 403, sofistadium 뉴스 406 — 두 번 재시도해도 동일하나 봇 차단으로 판단(같은 사실을 다른 소스·검색 결과로 확인), 죽은 링크로 단정 안 함

**남은 것**: 트랙 B 다음 순번: en-quadeca-life-1-tour-seattle-20261106, en-usher-chris-brown-rb-tour-atlanta-20261105, en-jimmy-eat-world-the-format-hollywood-bowl-20261107, en-olivia-rodrigo-unraveled-tour-philadelphia-20261107부터
**운영자/리서처 참고(추가 안 함)**: ① Usher·Chris Brown 4건 취소 중 Baltimore·Cincinnati·Columbia가 en에 등록돼 있으면 `[Cancelled]` 표기 필요(이번엔 창 내 B 순번 외라 미확인). ② Fuerza Regida Red Rocks 11/3 2회차 티켓 리스팅(eventworld)이 보이나 공식 발표 미확인. ③ Jonas Brothers 나머지 4건 설명 복사 묶음 여전. ④ 신규 미등록 공연 발견 없음

---

## 2026-10-26 · ko

로테이션상 ko가 가장 오래된 점검일(2026-10-19)이라 선택. 대상 창: 2026-08-27 ~ 2026-12-25(오늘 ±60일), 창 안 항목 188건(끝난 것 117 / 예정 71). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-10-26). push 전 `validate-data.mjs` 통과. 고친 항목·트랙 B 확인 항목 모두 `updated_at=2026-10-26`.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연(10/17~25)의 예매 필드·플래그 정리 + description 과거형 10건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null, 시제만 교정 — 새 사실 추가 없음): ko-kimdongryul-old-song-seoul-20261017(10/25 마지막 회차 종료), ko-oneus-full-moon-seoul-20261024, ko-sosubin-neulgeuraewaetdeon-seoul-20261024, ko-kimjiwon-wonederland-seoul-20261024, ko-kennyg-live-in-seoul-20261020, ko-day6-5th-fanmeeting-incheon-20261023, ko-yuchaehoon-home-seoul-20261024, ko-ghostival-2026-incheon-20261024("라인업은 아직 공개되지 않았다" → "발표 당시 공개되지 않았다"), ko-lucy-island-encore-seoul-20261023, ko-leeseunggi-gisungjeon-rak-seoul-20261024
- A-4 music_release 시제("발매한다" → "발매했다", 구매 링크 미변경) 10건 — 지난 회차 이월분 9건 + 1건: ko-evan-death-of-me-20260907, ko-kimheejae-reverb-20260907, ko-soyeon-solo-comeback-20260910, ko-inaminute-midnight-20260909, ko-allhours-unbound-20260910, ko-youngtak-gogo-20260914, ko-kickflip-kick-off-the-wall-pt1-20261006, ko-roykim-cry-out-loud-20261006(11/21~22 콘서트 문장은 아직 미래라 유지), ko-nctwish-i-spy-20261012, ko-onew-chakgak-20261020
- A-3: ko-postmalone-big-stadium-tour-seoul-20261002 approx=true 유지(연기·새 날짜 미발표)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- ko-bensonboone-wanted-man-tour-seoul-20261026 — NOL 상품 페이지 10/26(월) 오후 8시 킨텍스 제2전시장 10홀, 취소 공지 없음. `release_time` 20:00 추가, "시작 시각 추후 안내" 문장 → "오후 8시에 시작한다"
- ko-riize-prologue-single-20261026 — 10/26 0시 싱글 'Insomnia' 발매(미주중앙일보 10/18, SM). 제목·`release_time` 00:00 반영. 기사에 '프롤로그' 표현은 없으나 같은 날짜·같은 싱글로 판단(9/13 기사는 제목 미공개). name은 그대로 둠
- ko-illit-break-even-20261026 — 10/26 오후 6시 발매, 타이틀곡 '체포하겠어'(미주중앙일보 10/18). `release_time` 18:00, 타이틀곡 한 문장 추가
- ko-kimfeel-journey-20261029 — 10/29 오후 6시 발매 유지(스포츠경향 9/30). 변경 없음
- ko-kimjaehwan-yeoback-seoul-20261031 — 10/31~11/1 블루스퀘어 유지(미주중앙일보 10/12, NOL). 선예매 종료로 `presale=false`, 예매 문장 시제 교정
- ko-nujabes-metaphorical-ensemble-seoul-20261031 — NOL 10/31 18:00 100분, 출연진 동일, 취소 공지 없음. 변경 없음
- ko-kwonjinah-save-me-seoul-20261106 — 11/6 20시·7일 18시·8일 17시 명화라이브홀 유지(톱스타뉴스). 변경 없음(예매처 미확인이라 예매 필드 미보강)
- ko-ko1keyz-1st-fanmeeting-seoul-20261107 — NOL 11/7 14·19시, 11/8 14시 유지. 선예매 종료로 `presale=false`, 예매 문장 시제 교정. 공지에 11/8 19시 추가 회차 언급이 있으나 회차 목록엔 없어 미반영
- B-3 링크: 8건의 source/image/예매 URL 15개 실제 접속 — 전부 200. 죽은 링크 없음

**남은 것**: 트랙 A 이월 — description 시제 ko-lisa-press-play-20261023, ko-triples-love-and-pop-pt2-20261020, ko-plave-flame-milet-20260903, ko-oneus-first-light-20260923, ko-ryusujeong-all-the-colors-i-am-20260911, ko-verivery-give-me-five-seoul-20261003 / 8~9월 끝난 공연 예매 필드 잔존 후보(jaypark·kimjaejoong·leesu 8/29, fromis9, kimyoona, parkeunbin, johnpark, isul-live-festival, wayv, chomingyu, kimyongbin) — A-1 조건 해당 여부 다음 회차 확인. 트랙 B 다음 순번: ko-kgma-2026-20261107, ko-choiyuree-stay-busan-20261107, ko-txt-steal-the-wind-seoul-20261113, ko-choiyuree-stay-daegu-20261114부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. 김재환 [여백] 타이베이 공연(11/29 Legacy TERA)은 ko 범위 밖이라 참고만. ko-riize-prologue-single-20261026 name을 'Insomnia'로 바꿀지 판단 권장

---

## 2026-10-23 · ja

로테이션상 ja가 가장 오래된 점검일(2026-10-16)이라 선택. 대상 창: 2026-08-24 ~ 2026-12-22(오늘 ±60일), 창 안 항목 168건(끝난 것 79 / 예정 89). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-10-23). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 **실제로 고친 4건에만 `updated_at=2026-10-23`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 4건**
- A-1/A-2 끝난 공연의 예매 필드 정리 3건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null): ja-the-and-startours-earth-harajuku-20261017, ja-the-and-startours-earth-harajuku-20261018(+시제 "戻る一夜となる"→"なった"), ja-shai-maestro-guesthouse-20261020(10/20·21 2일 공연 종료, +시제 "来日する/披露する/開催。"→과거형)
- A-4 description 시제만 교정 1건: ja-charlie-puth-2026-20261016("開催される"→"開催された", "披露する予定。"→"披露する予定とされた。") — 새 사실 추가 없음
- A-3: 창 안 끝난 항목 중 approx=true는 여전히 ja-post-malone-2026-20261006 1건 — 연기·振替 미정이라 의도적으로 유지
- 오탐(이미 과거형 또는 다른 일정 서술): ryo-takaiwa, kato-kuniko(투어 2027년 3월까지 진행), abc-z-the-way-of-love, hinatazaka46-ichaicha-mushi, kamishiraishi-mone-bouquet, bmsg-fes-26, rei-makoto(2027 도쿄 공연 예고), sukiyaki-tokyo
- 계속 보류(설명 복사 묶음, 지난 회차와 동일 사유): ENDRECHERI yokohama 2건, Scaffold 3 東京/大阪
- 의도적 제외(투어 잔여 일정 진행 중): ryokushaka-arena-tour, nightmare-tour, peter-gallway-sahashi(~10/29), abc-z-way-of-love-tour(~11/24)

**트랙 B (임박 점검) — 8건 확인, 변경 없음** (공연일 가까운 순, `updated_at` 없는 항목. 지난 회차에 확인한 number-i 札幌·YOASOBI·MWAM 싱글은 건너뜀)
- ja-ovall-glimmer-tour-osaka-20261029 — SMASH 공식 페이지에 10/29 JANUS OPEN 18:30/START 19:00 그대로, 当日券あり. 변경 없음
- ja-snowman-dome-tour-all-suite-sapporo-20261030 — MENT RECORDING 공식 투어 페이지 10/30·31 17:00, 11/1 일정 유지. 변경 없음
- ja-festival-de-frue-2026-20261031 — 공식 사이트 10/31·11/1 타임테이블 게재(坂本慎太郎·Juana Molina·Pachyman 등). 변경 없음
- ja-jo0ji-ikari-tour-2026-20261101 — KT Zepp Yokohama 11/1 개막 유지(Sony Music·e+·티켓 리스팅). 변경 없음
- ja-harada-tomoyo-renai-shosetsu-5-20261104 — 11/4 발매 유지(CDJournal·Billboard JAPAN). 변경 없음
- ja-motoharu-sano-in-and-out-tokyo-20261105 — DISK GARAGE 일정에 11/5 SGC HALL ARIAKE 유지. 변경 없음
- ja-yonezu-kenshi-ghost-2026-20261106 — REISSUE RECORDS 공식(10/6 갱신) 長野ビッグハット 11/6·7 유지, 10월 월드투어 발표 기사도 "11月6日開幕" 표기. 변경 없음
- ja-flumpool-kokokaranouta-shibuya-20261107 — 공식 라이브 페이지 "予定通り開催". 변경 없음
- B-3 링크: 8건 source/image/예매 URL 13개 실제 접속 — 전부 200(ぴあ 단축 URL 2건·REISSUE source는 리다이렉트로 정상 도착) → 죽은 링크 없음

**남은 것**: 위 보류 4건(설명 복사). 트랙 B 다음 순번: ja-punk-rock-connection-2026-20261107, ja-wiener-philharmoniker-week-japan-2026-20261107~, ja-kai-yoshihiro-homecoming-tour-haneda-20261108부터
**리서처 참고(추가 안 함)**: ① ja-yonezu-kenshi-ghost-2026 설명의 "当選発表は8月12日正午が予定されている"는 지난 일정이라 시제 정리 필요(예정 공연이라 이번엔 미수정). ② 米津玄師 월드투어「KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST」 발표(10월, realsound) — ja 미등록 여부 확인 필요. ③ ENDRECHERI·Scaffold 설명 복사 정리 여전히 필요

---

## 2026-10-21 · en

로테이션상 en이 가장 오래된 점검일(2026-10-14)이라 선택. 대상 창: 2026-08-22 ~ 2026-12-20(오늘 ±60일), 창 안 항목 225건(끝난 것 114 / 예정 111). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-10-21). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 **실제로 고친 17건에만 `updated_at=2026-10-21`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 16건**
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 15건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null) + 해당 공연 문장만 시제 교정(투어 잔여 일정 서술은 현재형 유지, 새 사실 추가 없음):
  지난 회차 이월 5건 en-trombone-shorty-orleans-avenue-fall-chattanooga-20261008, en-zz-top-the-big-one-nashville-20261008, en-amon-amarth-allfather-awakens-manchester-20261009, en-godsmack-rise-of-rock-airway-heights-20261009, en-ryan-bingham-still-gettin-away-fall-memphis-20261013 / 신규 en-jonas-brothers-burning-up-all-over-again-indianapolis-20261015, en-tyla-apop-world-tour-london-20261015, en-usher-chris-brown-rb-tour-east-rutherford-20261015, en-highlight-fan-con-seoul-20261016(10/16~18 종료), en-nice-as-fuck-10th-anniversary-pasadena-20261016, en-nexz-saucin-the-world-seoul-20261017 / -20261018, en-omoinotake-one-man-tour-seoul-20261017, en-allison-russell-hour-of-chaos-boston-20261018, en-the-national-ab100-san-sebastian-20261018("go on sale" → "went on sale")
- A-4 music_release 시제 1건(구매 링크 규칙대로 미변경): en-the-avalanches-no-bad-memories-20261016
- ⚠ en-jonas-...-indianapolis-20261015는 고치자 같은 투어 5건과 58~67% 설명 복사 오류 → **기존 데이터 + 지난 회차 확인 사실(19:30 시작, Magnus Ferrell·Deleasa 오프닝)만으로 문장 재구성**해 기준 아래로 내림, 지난 회차에 보류했던 `release_time` 19:30도 이번에 반영
- 의도적 제외: en-kenny-g-live-in-seoul-20261020(10/20~21 2회 중 오늘 10/21 공연 진행 중 — festival_days 없어 스캔에 잡혔지만 끝난 공연 아님, 다음 회차 대상), en-post-malone-big-stadium-seoul-20261002 approx=true 유지(연기·새 날짜 미발표). 오탐: en-riot-fest-2026(“William”), en-neil-young-willie-nelson 2건(이미 과거형), en-lucinda-williams-...-atlanta(투어 진행 중 서술)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- en-jonas-brothers-burning-up-all-over-again-rosemont-20261022 — 10/22 Allstate Arena 일정 유지(예매·이벤트 목록 다수), 취소 공지 없음. 변경 없음. ("Deleasa joins" 문법 오류 있으나 고치면 설명 복사 검사에 걸려 보류)
- en-anderson-paak-cordae-heavy-is-the-crown-20261023 — 10월 발매 유지(hiphop-n-more·Ratings Game 8/19). 변경 없음
- en-claud-me-and-the-music-20261023 — 10/23 Dead Oceans 유지(레이블 공지·The Line of Best Fit). 변경 없음
- en-jay-z-30th-anniversary-los-angeles-20261023 — SoFi 10/23·24 2회 유지(추가 공연 공지, 취소·연기 보도 없음). 지난 예매 문장 시제 교정("Presales open" → "opened")
- en-tony-iommi-from-the-dark-20261023 — 10/23 BMG 발매 유지(Shore Fire 보도자료). 변경 없음
- en-wolves-in-the-throne-room-estuary-20261023 — 10/23 Relapse 유지(Relapse 상품 페이지·Treble). 변경 없음
- en-jodeci-forever-my-lady-35th-san-francisco-20261024 — 투어 개막 The Masonic 유지, 다음 날 10/25 YouTube Theater 공식 페이지와 일치. 2025년 K-Ci 입원 취소 외 이번 투어 취소 보도 없음. 변경 없음
- en-katseye-wildworld-tour-belmont-park-20261024 — 10/24·25 UBS Arena 유지(위키 투어 문서), 취소 없음. **참고**: 10/8 Sophia가 북미 레그 전체 불참 확정 — 설명엔 멤버 구성 서술이 없어 변경 없음
- B-3 링크: 8건 source/image/예매 URL 13개 실제 접속 — 12개 200, Jonas Rosemont source_url(공연장 뉴스) 406(지난 회차와 동일한 봇 차단, 같은 사실 다른 소스로 확인) → 죽은 링크 없음

**남은 것**: 트랙 A — en-kenny-g-live-in-seoul-20261020(10/21 종료 후 예매 플래그 정리). 트랙 B 다음 순번: en-tame-impala-deadbeat-perth-20261024, en-bryan-adams-bare-bones-las-vegas-20261028부터
**운영자/리서처 참고(추가 안 함)**: ① Jonas Brothers 투어 나머지 5건(philadelphia/rosemont/denver/belmont-park/prudential-center) 설명 복사 묶음 여전 — 리서처 재작성 필요. ② en-tony-iommi-from-the-dark `platforms`가 Streaming뿐 — 실제 바이닐·CD·디지털 발매(Shore Fire). ③ 신규 미등록 공연 발견 없음

---

## 2026-10-19 · ko

로테이션상 ko가 가장 오래된 점검일(2026-10-12)이라 선택. 대상 창: 2026-08-20 ~ 2026-12-18(오늘 ±60일), 창 안 항목 193건(끝난 것 125 / 예정 68). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-10-19). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 **실제로 고친 25건에만 `updated_at=2026-10-19`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 + description 과거형 11건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 필드 null, 시제만 교정 — 새 사실 추가 없음): ko-yosea-asia-tour-seoul-20261009, ko-allhours-rise-up-seoul-20261010, ko-cero-contemporary-seoul-cruise-20261010, ko-charlieputh-whatevers-clever-goyang-20261011(지난 회차 이월분 4건 여기까지), ko-hwangminhyun-dowongyeong-seoul-20261016, ko-highlight-fancon-seoul-20261016, ko-omoinotake-one-man-tour-seoul-20261017, ko-ano-live-in-seoul-20261017, ko-gmf-2026-20261017(festival_days 마지막 날 10/18 기준), ko-takasetoya-asia-tour-seoul-20261018, ko-paul-gilbert-wroc-world-tour-seoul-20261018
- A-4 music_release 시제("발매한다" → "발매했다", 구매 링크는 규칙대로 미변경) 9건: ko-triples-love-and-pop-pt2-20261020, ko-kimjaejoong-the-wave-single-20260820, ko-tiffanyyoung-edge-of-calm-20260820, ko-eungaeun-jeonguk-paldo-20260824, ko-tuide-tune-and-play-20260824, ko-kimkitae-namu-gabang-20260826, ko-taemin-phase1-soft-violence-20260831("서울 공연 날짜 아직 미공개" → "발표 당시 미공개"), ko-82major-heat-20260901, ko-shinwonho-super-star-20260902
- 의도적 제외: ko-kimdongryul-old-song-seoul-20261017 — 10/22~25 잔여 회차 진행 중(festival_days 없음, 끝난 공연 아님). ko-postmalone-big-stadium-tour-seoul-20261002 approx=true 유지(연기·새 날짜 미발표). 오탐: ko-kimyongbin-serenade-seoul-20260919("진행될 계획이었다" — 이미 과거형)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- ko-onew-chakgak-20261020 — 10/20 오후 6시 발매 유지, 3곡(착각·Mind Games·Tic Tac Toe)(스타뉴스 10/13). `release_time` 18:00 추가, **`publisher` SM엔터테인먼트 → 그리핀엔터테인먼트**(코리아헤럴드: Griffin Entertainment 확인)
- ko-kennyg-live-in-seoul-20261020 — 10/20~21 광운대 동해문화예술관 유지(노컷뉴스). 변경 없음
- ko-lucy-island-encore-seoul-20261023 — 10/23~25 화정체육관 유지. "예매 일정은 추후 공지" 서술 → 9/17 20시 멜론티켓 팬클럽 선예매·9/22 20시 일반 예매로 갱신, 두 datetime 반영(스포츠경향 9/18). 일반 예매처 미확인이라 URL은 null 유지
- ko-lisa-press-play-20261023 — 10/23 발매 유지(노컷뉴스). 변경 없음
- ko-day6-5th-fanmeeting-incheon-20261023 — 10/23~25 인스파이어 아레나 유지. 지난 예매 문장 시제 교정, 선예매 종료로 `presale=false`
- ko-leeseunggi-gisungjeon-rak-seoul-20261024 — **회차 추가**: NOL 공식 상품 페이지에 10/23(금) 19:30 추가 공연(9/11 18시 예매 오픈) 게재 → `release_date` 2026-10-23·`release_time` 19:30, description 회차 서술 갱신. id는 그대로 둠
- ko-sosubin-neulgeuraewaetdeon-seoul-20261024 — NOL 페이지 10/24 18시·10/25 17시 올림픽홀, 취소 공지 없음(10/8 추가석 오픈). 변경 없음
- ko-kimjiwon-wonederland-seoul-20261024 — 10/24~25 성신여대 운정그린캠퍼스 대강당 유지(엑스포츠뉴스). 예매 문장 시제 교정
- B-3 링크: 8건의 source/image/예매 URL 20개 실제 접속 — 전부 200. 죽은 링크 없음

**남은 것**: 트랙 A 이월 — music_release 시제("발매한다") 9건(ko-evan-death-of-me-20260907, ko-kimheejae-reverb-20260907, ko-soyeon-solo-comeback-20260910, ko-inaminute-midnight-20260909, ko-allhours-unbound-20260910, ko-youngtak-gogo-20260914, ko-kickflip-kick-off-the-wall-pt1-20261006, ko-roykim-cry-out-loud-20261006, ko-nctwish-i-spy-20261012) + 10/25 이후 ko-kimdongryul-old-song-seoul-20261017. 트랙 B 다음 순번: ko-bensonboone-wanted-man-tour-seoul-20261026, ko-riize-prologue-single-20261026, ko-illit-break-even-20261026, ko-kimfeel-journey-20261029부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. ko-leeseunggi-gisungjeon-rak-seoul-20261024의 id 날짜(1024)가 첫 회차(1023)와 어긋남, ko-triples-love-and-pop-pt2-20261020도 여전히 동일 — id 정리 여부 판단 권장

---

## 2026-10-16 · ja

로테이션상 ja가 가장 오래된 점검일(2026-10-07)이라 선택. 대상 창: 2026-08-17 ~ 2026-12-15(오늘 ±60일). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정(파일 상단 `last_updated` 2026-10-16). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 AGENTS.md §4-5를 따라 **실제로 고친 14건에만 `updated_at=2026-10-16`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 13건**
- A-1/A-2 끝난 공연의 예매 필드 정리 6건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null): ja-abc-z-connection-vol2-20260819(+시제), ja-choi-yuree-concert-in-japan-20260830, ja-hosono-haruomi-prelude-20260902, ja-jisung-our-scene-20260918, ja-kai-yoshihiro-homecoming-tour-yokohama-20261003, ja-ezra-collective-tokyo-20261013(+시제)
- A-4 description 시제만 교정 7건(있는 문장의 시제만, 새 사실 추가 없음): ja-boynextdoor-knock-on-vol2-japan-20260821(투어 10/11 종료 — 지난 회차 이월분), ja-jaurim-life-tokyo-2026-20260829(이월분 "販売されている"), ja-sakanaction-toumei-osakajo-hall-20260912, ja-yamanaka-chihiro-happy-go-lucky-20260930, ja-snowman-amenity-20261007(발매 문장만, 구매 링크 규칙 무관), ja-bmsg-fes-26-20261010(festival_days 마지막 날 10/12 기준), ja-rei-makoto-rcrew-fanmeeting-osaka-20261012
- A-3: 창 안 끝난 항목 중 approx=true는 ja-post-malone-2026-20261006 1건뿐 — 연기·振替 미정이라 **의도적으로 유지**
- **보류 4건(설명 복사 묶음)**: ja-endrecheri-billboard-live-tour-2026-yokohama-20261013 / -20261014, ja-scaffold-3-tokyo-20261013 / ja-scaffold-3-osaka-20261015 — 끝난 공연이라 예매 필드 정리·시제 교정 대상이지만, 고치면 `updated_at=오늘`이 붙어 validate-data의 "설명 복사" 검사(ENDRECHERI 94%/75%, Scaffold 87%)에 걸림. 기존부터 있던 복사 묶음이라 설명 재작성은 점검 범위를 넘는다고 판단해 미반영 → **리서처 정리 필요**
- 의도적 제외(투어 잔여 일정 진행 중): ja-ryokushaka-arena-tour-2026-20260919(~12/6), ja-nightmare-tour-2026-20260919, ja-peter-gallway-sahashi-full-circle-20261010(~10/29), ja-abc-z-way-of-love-tour-20261014(~11/24)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- ja-charlie-puth-2026-20261016 — 오늘 10/16 ぴあアリーナMM 18:00/19:00 정상(10/7자 기사, 취소·연기 공지 없음). 6월 올랜도 1회 취소 외 추가 취소 보도 없음. source/image URL 200. 변경 없음
- ja-the-and-startours-earth-harajuku-20261017 / -20261018 — e+ 아티스트 페이지에 STARTOURS～Earth～ 原宿RUIDO 일반발매 게재 유지, source(CDJournal)·general_sale_url 200. 변경 없음
- ja-shai-maestro-guesthouse-20261020 — 코튼클럽 공식 스케줄에 "SHAI MAESTRO TRIO : The Guesthouse" 게재, 예약 링크 exec/5722가 공식 스케줄에서 그대로 연결됨(직접 curl은 세션 없이 "システムエラー" 페이지 — 2회 확인, 사이트 자체 링크라 **죽은 링크로 단정 안 함**). 변경 없음
- ja-number-i-no3-sapporo-20261024 — LIVE NATION H.I.P. 공식 페이지 10/24 札幌ドーム 14:00/16:00, 전 일정 동일·취소 공지 없음. 변경 없음
- ja-yoasobi-chowakusei-2026-20261024 — THE FIRST TIMES(9/12) 京セラドーム 10/24·25 유지. source·image 200. 변경 없음
- ja-kobayashi-watashi-tobutame-20261025 — ローチケ 아티스트 페이지: 10/25 JANUS 일반발매(先着) 판매 중, 11/8 I'M A SHOW 지정석 매진·立見 추가판매. 선예매가 끝났는데 `presale=true`로 남아 있어 **`presale=false`·`general_sale=true`, general_sale_url=ローチケ 페이지**로 수정(일반발매 개시 일시는 미확인이라 null 유지)
- ja-mwam-firestarter-single-20261028 — HMV 공지로 10/28 발매 유지 확인, source(PR TIMES) 200. 변경 없음

**남은 것**: 위 보류 4건(설명 복사). 트랙 B 다음 순번: ja-ovall-glimmer-tour-osaka-20261029, ja-snowman-dome-tour-all-suite-sapporo-20261030, ja-festival-de-frue-2026-20261031부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. ENDRECHERI 빌보드라이브 투어(横浜 2건 + 大阪 2건 + 東京 1건)·Scaffold 3(東京/大阪) 설명 복사 정리 필요

---

## 2026-10-14 · en

로테이션상 en이 가장 오래된 점검일(2026-10-05)이라 선택. 대상 창: 2026-08-15 ~ 2026-12-13(오늘 ±60일), 창 안 항목 217건(끝난 것 98 / 예정 119). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-10-14). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 AGENTS.md §4-5를 따라 **실제로 고친 22건에만 `updated_at=2026-10-14`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 19건(§7대로 `presale`/`general_sale=false` + 예매 URL·datetime 6개 필드 null) + 해당 공연 문장만 시제 교정(개최 결과는 단정하지 않고 "was scheduled to"로 처리, 투어 잔여 일정 서술은 현재형 유지):
  en-austin-city-limits-festival-20261002(2주말 10/9~11까지 종료 확인 후 정리), en-zara-larsson-midnight-sun-seoul-20261005, en-monsta-x-nexus-newyork-20261006, en-phish-fall-tour-richmond-20261006, en-the-weeknd-after-hours-til-dawn-seoul-20261007, en-wynonna-judd-hard-truth-new-york-20261008("due October 2" → "slated for October 2" — 발매 여부 미확인), en-10cm-the-missing-tracks-seoul-20261009, en-akmu-paradise-of-rumors-seoul-20261009 / -20261010 / -20261011, en-amon-amarth-o2-apollo-manchester-20261009, en-beat-fall-tour-santa-cruz-20261009, en-allhours-rise-up-seoul-20261010, en-steve-lacy-radio-city-20261010, en-triples-andless-seoul-20261010 / -20261011, en-charlie-puth-whatevers-clever-seoul-20261011, en-shakira-las-mujeres-ya-no-lloran-madrid-20261011, en-pussycat-dolls-pcd-forever-london-20261013
- A-4 description 시제만 교정 1건: en-garth-brooks-blame-it-all-roots-denver-20260904(지난 회차 이월분)
- ⚠ 수정 항목에 `updated_at=오늘`이 붙으면 validate-data의 "설명 복사" 검사가 오류로 잡음 → en-phish-fall-tour-richmond-20261006(Atlantic City 항목과 50%), en-beat-fall-tour-santa-cruz-20261009(Inglewood 항목과 52%)는 **이미 데이터에 있던 사실만으로 문장을 재구성**해 기준 아래로 내림(새 사실 추가 없음)
- A-3: 창 안 끝난 항목 중 approx=true는 en-post-malone-big-stadium-seoul-20261002 1건뿐 — 연기·새 날짜 미발표라 **의도적으로 유지**

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- en-jonas-brothers-burning-up-all-over-again-indianapolis-20261015 — 10/15 Gainbridge Fieldhouse 정상, 19:30 시작, 게스트 Magnus Ferrell·Deleasa(공연장 공식 이벤트 페이지). **release_time 19:30 반영 보류**: 고치면 updated_at=오늘이 되어 같은 투어 4개 항목과 71~76% 설명 복사 오류가 남(기존부터 있던 복사 묶음). 설명 재작성은 점검 범위를 넘어 미반영 — 리서처 정리 필요
- en-tyla-apop-world-tour-london-20261015 — 10/15 O2 Academy Brixton 정상(FACT Magazine). 지난 예매·투어 개막 문장 시제 교정
- en-usher-chris-brown-rb-tour-east-rutherford-20261015 — 10/15 MetLife 정상, 19:30 시작(TicketNews) → release_time 19:30
- en-nice-as-fuck-10th-anniversary-pasadena-20261016 — 10/16 Sid the Cat 투어 첫 공연 일정 유지(mxdwn 9/10 투어 목록). 변경 없음
- en-angele-instinct-20261016 — 10/16 발매 유지(Paris Match 9/12). 변경 없음
- en-fontaines-dc-dopamine-chamber-20261016 — 10/16 XL 발매 유지(releasewave). 변경 없음
- en-insomnium-netherworlds-20261016 — 10/16 발매 유지(Century Media 공식 스토어). 변경 없음
- en-rachel-chinouriri-i-think-i-spoke-too-soon-20261016 — 10/16 발매 유지(음반점 예약 페이지). 변경 없음
- B-3 링크: 위 8건의 source/image/예매 URL 14개를 실제로 열어 봄 — 12개 200, Jonas·Usher의 source_url(공연장 뉴스 페이지)은 406(봇 차단으로 판단, 같은 사실은 다른 소스로 확인) → 죽은 링크로 단정한 것 없음, 변경 없음

**남은 것**: 트랙 A 이월 5건(플래그만 남은 것 — 예매 URL은 이미 null): en-trombone-shorty-orleans-avenue-fall-chattanooga-20261008, en-zz-top-the-big-one-nashville-20261008, en-amon-amarth-allfather-awakens-manchester-20261009, en-godsmack-rise-of-rock-airway-heights-20261009, en-ryan-bingham-still-gettin-away-fall-memphis-20261013. ⚠ 이 중 Godsmack·Ryan Bingham·Trombone Shorty·Amon Amarth(allfather)는 같은 투어의 다른 항목과 설명이 겹칠 수 있어 고칠 때 validate 복사 검사 주의. 트랙 B 다음 순번: en-allison-russell-hour-of-chaos-boston-20261018, en-the-national-ab100-san-sebastian-20261018, en-jonas-brothers-...-rosemont-20261022, 10/23 발매 앨범들부터
**운영자/리서처 참고**: ① Jonas Brothers 투어 항목들(indianapolis/rosemont/denver/belmont-park/prudential-center/philadelphia) 설명이 서로 55~76% 같음 — 고치는 순간 검증이 막히므로 리서처가 항목별 설명 재작성 필요. ② Amon Amarth 맨체스터 10/9 중복 2건 여전히 미병합. ③ ACL 항목은 `festival_days` 부재 문제가 있었으나 이제 2주말 모두 종료라 실질 영향 없음
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음

---

## 2026-10-12 · ko

로테이션상 ko가 가장 오래된 점검일(2026-10-02)이라 선택. 대상 창: 2026-08-13 ~ 2026-12-11(오늘 ±60일), 창 안 항목 195건(끝난 것 129 / 예정 66). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-10-12). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 **실제로 고친 25건에만 `updated_at=2026-10-12`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연의 예매 필드·플래그 정리 + description 과거형 18건(§7대로 `presale`/`general_sale=false` + 존재하는 예매 URL·datetime 필드 null, 시제만 교정 — 새 사실 추가 없음):
  ko-busan-rock-festival-20261002, ko-edc-korea-2026-20261003, ko-letsrock-festival-2026-20261003, ko-youngtak-tak-show5-seoul-20261003, ko-leechangsub-unknown-seoul-20261009, ko-andteam-blaze-the-way-encore-seoul-20261003, ko-choiyuree-stay-seoul-20261003(서울 공연 항목만 — 부산·대구 일정 서술은 그대로), ko-leehi-hibiscus-garden-live-20261003, ko-leo-muse-fanmeeting-seoul-20261003, ko-nakajimakento-idol1st-kenty-seoul-20261003, ko-sandeul-baramgyeol-seoul-20261003, ko-xmf-2026-20261003, ko-jogwanwoo-autumn-miracle-bucheon-20261004, ko-zaralarsson-midnight-sun-seoul-20261004, ko-theweeknd-after-hours-til-dawn-goyang-20261007, ko-10cm-the-missing-tracks-seoul-20261009, ko-jx-core-incheon-20261009, ko-pentagon-101010-seoul-20261009
- A-4 description 시제만 교정 2건: ko-persona-live-tour-resonance-seoul-20261003, ko-jarasum-jazz-2026-20261009(festival 10/9~11 종료)
- A-3: 창 안 끝난 항목 중 approx=true는 ko-postmalone-big-stadium-tour-seoul-20261002 1건뿐 — 연기 상태·새 날짜 미발표라 **의도적으로 유지**
- 오탐 확인(변경 없음): ko-nflying-into-rem-busan-20260815 / ko-kimyongbin-serenade-seoul-20260919 / ko-okf2026-orjet-kpop-festa-20260926 — 이미 과거형("예정이었다")

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- ko-sunghanbin-solo-debut-20261012 — 오늘 18시 미니 1집 'DEAD:ALIVE' 발매 확인(텐아시아/스포츠경향). "앨범명 미공개" 서술 → 앨범명·타이틀곡 'UNDEAD'·8곡으로 갱신, `release_time` 18:00
- ko-nctwish-i-spy-20261012 — 10/12 발매·6곡 확인(텐아시아 10/7). 변경 없음
- ko-hwangminhyun-dowongyeong-seoul-20261016 — 10/16~18 코엑스아티움 정상, 이후 도쿄·마카오·타이베이(코리아데일리 10/9). 지난 예매 문장 시제 교정, 일반예매 시작 후라 `presale=false`
- ko-highlight-fancon-seoul-20261016 — 10/16~18 장충체육관 정상(일간스포츠). 변경 없음
- ko-gmf-2026-20261017 — 10/17~18 올림픽공원 정상, 9/30 타임테이블 공개(일간스포츠). 낡은 "1차 라인업·4개 스테이지·티켓 오픈 추후 발표" 서술 → 3개 스테이지·48팀·1일권 13만2000원으로 갱신
- ko-kimdongryul-old-song-seoul-20261017 — 10/17~19·22~25 세종대극장 7회 정상(스타뉴스 등). 지난 티켓 오픈 문장 시제 교정. 시작 시각·주최사는 확인 못 해 null 유지
- ko-onew-chakgak-20261020 — 10/20 싱글 '착각' 발매 일정 유지, 선공개곡 9/29 'Mind Games'·10/7 'Tic Tac Toe' 확인(뉴스핌/싱글리스트). 변경 없음
- ko-triples-love-and-pop-pt2-20261020 — **발매일 변경**: 10/20 → **10/16 오후 1시** 싱글 'Andless'(Soompi 10/11, 톱스타뉴스 2건 일치). `release_date`·`release_time` 13:00·name·description(앨범→싱글) 갱신. id는 그대로 둠(id 변경은 링크·중복 위험)
- B-3 링크: 예매처는 직접 열지 않고(NOL 페이지 fetch 권한 대기 시간 초과) 언론으로 개최·판매 진행 교차 확인 → 죽은 링크로 단정한 것 없음

**남은 것**: 트랙 A 이월 — A-1/A-2 4건(ko-yosea-asia-tour-seoul-20261009, ko-allhours-rise-up-seoul-20261010, ko-charlieputh-whatevers-clever-goyang-20261011, ko-cero-contemporary-seoul-cruise-20261010) + 지난 회차부터 이월된 music_release 시제("발매한다") 약 21건(ko-astro-mj-right-20260819 ~ ko-roykim-cry-out-loud-20261006). 트랙 B 다음 순번: ko-kennyg-live-in-seoul-20261020, ko-lucy-island-encore-seoul-20261023, ko-lisa-press-play-20261023, ko-day6-5th-fanmeeting-incheon-20261023부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. ko-triples-love-and-pop-pt2-20261020의 id 날짜(1020)가 실제 발매일(1016)과 어긋남 — 리서처가 id 정리 여부 판단 권장

---

## 2026-10-07 · ja

로테이션상 ja가 가장 오래된 점검일(2026-09-30)이라 선택. 대상 창: 2026-08-08 ~ 2026-12-06(오늘 ±60일), 창 안 항목 174건(끝난 것 87 / 예정 87). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정. push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 AGENTS.md §4-5를 따라 **실제로 고친 22건에만 `updated_at=2026-10-07`**, 항목 단위 `last_updated`는 넣지 않음(파일 최상위에만 쓰는 규칙 우선).

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연에 남은 예매 필드 정리 4건(§7대로 `presale`/`general_sale=false` + URL·datetime null) + 서술 과거형:
  ja-avenged-sevenfold-tokyo-20260930, ja-the-cribs-selling-a-vibe-20261002, ja-wasuta-zepp-shinjuku-20261004(도쿄 공연 단일 항목이라 정리 — 이후 아이치·해외 일정 서술은 현재형 유지), ja-augusta-camp-2026-20260815(마감일이 있어 A-1 조건엔 안 걸리지만 종료 공연의 ぴあ URL 잔존이라 §7대로 정리)
- A-3: 창 안 끝난 항목 중 approx=true는 ja-post-malone-2026-20261006 1건뿐 — 연기·振替 미정이라 **의도적으로 유지**
- A-4 description 시제만 교정 16건(있는 문장의 시제만, 새 사실 추가 없음 — 개최 결과는 단정하지 않고 "予定された/決まっていた"로 처리):
  ja-david-byrne-ss-extra-20260813, ja-holly-humberstone-ss-extra-20260813, ja-jon-spencer-ss-extra-20260818, ja-boynextdoor-boom-boom-boom-20260818, ja-milet-made-of-glass-20260819(지난 예약 접수 문장 삭제), ja-nakajima-kento-onigoto-20260819, ja-ikimonogakari-sayonara-lara-20260826, ja-ryo-takaiwa-spectacular-20260826, ja-number-i-numbers-ur26-20260825, ja-sakanaction-toumei-budokan-20260908, ja-sakanaction-toumei-glion-arena-kobe-20260930, ja-abc-z-the-way-of-love-20260930, ja-hinatazaka46-ichaicha-mushi-20260930, ja-kai-yoshihiro-homecoming-complete-edition-20260930, ja-kai-yoshihiro-homecoming-tour-yokohama-20261003, ja-kamishiraishi-mone-bouquet-20261003(festival_days 마지막 날 10/4 기준 종료)
- 의도적 제외: ja-nightmare-tour-2026-20260919 / ja-ryokushaka-arena-tour-2026-20260919 / ja-boynextdoor-knock-on-vol2-japan-20260821(투어 전체 항목, 잔여 일정 진행 중), ja-babymonster-choom-japan-kyocera-20260922(presale 마감일 명시돼 A-1 비해당)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, `updated_at` 없는 항목)
- ja-snowman-amenity-20261007 — 오늘 10/7 발매 확인(HMV/Real Sound/THE FIRST TIMES). 변경 없음
- ja-peter-gallway-sahashi-full-circle-20261010 — 10/10 개막~10/28·29 BLUES ALLEY JAPAN 피날레 확인(チケット流通センター 일정 목록/e+). 변경 없음
- ja-rei-makoto-rcrew-fanmeeting-osaka-20261012 — 10/12·13 SkyシアターMBS, Rcrew 회원 한정·10,500엔 확인(ステージナタリー/ぴあ/CDJournal). 변경 없음
- ja-endrecheri-billboard-live-tour-2026-yokohama-20261013 / -20261014 — 10/13·14 ビルボードライブ横浜 2부제 정상(otomo.net 등). 일반발매(10/1) 이미 시작 → 설명 "開始する"→"開始した", `presale=false`·`general_sale=true`로 데이터 내 일시와 맞춤. general_sale_url은 공식 URL 미확인이라 채우지 않음
- ja-ezra-collective-tokyo-20261013 — 10/13 豊洲PIT 19:00 정상(ローチケ/ticketjam). 변경 없음
- ja-scaffold-3-tokyo-20261013 — 10/13 SHIBUYA CLUB QUATTRO 18:00/19:00 정상(HOUYHNHNM/WWD JAPAN). 변경 없음
- ja-abc-z-way-of-love-tour-20261014 — 10/14·15 オリックス劇場 개막 확인(さきがけ/THE FIRST TIMES). 18:00 개연 표기는 재판매 사이트뿐이라 release_time null 유지. 변경 없음
- B-3 링크: 예매처·출처 URL은 샌드박스 제한(직접 fetch 불가)으로 열지 못해 검색 결과로 개최·판매 진행 교차 확인 → 죽은 링크로 단정한 것 없음

**남은 것**: A-4 시제 후보 이월 — ja-jaurim-life-tokyo-2026-20260829("販売されている"), ja-boynextdoor-knock-on-vol2-japan-20260821(투어 10/11 종료 후 정리 대상). 트랙 B 다음 순번: ja-scaffold-3-osaka-20261015, ja-charlie-puth-2026-20261016, ja-the-and-startours-earth-harajuku-20261017부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음
**기록 정정**: 이 로그의 첫 push(c68cbb9)에 공용 /tmp 임시 파일 혼선으로 JA 리서처 로그 내용이 잘못 삽입됐었음 → 바로 다음 커밋에서 정정(해당 내용은 리서처 로그 파일 쪽에 원본이 있음)

---

## 2026-10-05 · en

로테이션상 en이 가장 오래된 점검일(2026-09-28)이라 선택. 대상 창: 2026-08-06 ~ 2026-12-04(오늘 ±60일), 창 안 항목 196건(끝난 것 76 / 예정 120). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-10-05). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 AGENTS.md §4-5를 따라 **실제로 고친 22건에만 `updated_at=2026-10-05`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연에 남은 예매 필드·플래그 정리 13건(§7대로 `presale`/`general_sale=false` + URL·datetime null) + 해당 공연 서술만 과거형(투어 잔여 일정 서술은 현재형 유지):
  en-audrey-hobert-staircase-to-stardom-brooklyn-20260929, en-erykah-badu-alchemist-hollywood-bowl-20260929, en-erykah-badu-alchemist-los-angeles-20260929, en-ringo-starr-all-starr-band-queens-20261001, en-rush-fifty-something-houston-20261001(시제는 이미 과거형), en-schoolboy-q-blank-face-10-years-atlanta-20261001, en-sugarland-ride-or-die-st-augustine-20261001, en-jonas-brothers-burning-up-all-over-again-philadelphia-20261002, en-phish-fall-tour-atlantic-city-20261002, en-andteam-blaze-the-way-encore-seoul-20261003("미니앨범이 나온다" → "나올 예정이었다" — 발매 여부 미확인이라 사실로 승격 안 함), en-edc-korea-2026-20261003("70팀 이상이 공연한다" → "출연 예정으로 발표됐다"), en-lets-rock-festival-2026-20261003, en-zara-larsson-midnight-sun-seoul-20261004(10/5 공연 항목은 별도라 그쪽 예매 링크 유지)
- A-3: 창 안 끝난 항목 중 approx=true는 en-post-malone-big-stadium-seoul-20261002 1건뿐 — 연기 상태로 새 날짜 미발표라 **의도적으로 유지**
- A-4 description 시제만 교정 7건(지난 회차 이월분, 새 사실 추가 없음): en-foo-fighters-take-cover-detroit-20260806, en-mamamoo-2026-us-reunion-tour-belmont-park-20260812, en-bts-world-tour-arirang-arlington-20260815, en-garth-brooks-blame-it-all-on-my-roots-indianapolis-20260820, en-bad-bunny-cerramos-en-casa-san-juan-20260822, en-bad-bunny-cerramos-en-casa-san-juan-20260823, en-bon-jovi-forever-tour-edinburgh-20260828

**트랙 B (임박 점검) — 8건 확인** (지난 회차 이월 순번 ACL부터, `updated_at` 없는 임박 항목 순)
- en-austin-city-limits-festival-20261002 — 2주말(10/2~4, 10/9~11) 정상 진행, 2주말 티켓 판매 중(ACL 공식 FAQ/austintexas.gov). **졸업 처리 안 함**, 변경 없음
- en-monsta-x-nexus-newyork-20261006 — 10/6 MSG Infosys Theater 정상(Live Nation/Pollstar). 변경 없음
- en-phish-fall-tour-richmond-20261006 — 10/6~7 정상, 19:00 시작(JamBase/Stereoboard) → release_time 19:00, 지난 티켓 요청 기간 문장 시제 교정
- en-beyond-the-music-2026-salford-20261007 — 10/7~9 MediaCity 정상(공식/MediaCityUK). 변경 없음
- en-oso-oso-exchange-of-information-allston-20261007 — 10/7 Brighton Music Hall 정상(Consequence/Scene Point Blank). 18:30 표기는 재판매 사이트 한 곳뿐이라 release_time null 유지
- en-trombone-shorty-orleans-avenue-fall-chattanooga-20261008 — 10/8 19:30 Walker Theatre 정상(JazzNearYou/TickPick). 변경 없음
- en-wynonna-judd-hard-truth-new-york-20261008 — 10/8 Bowery Ballroom 정상, 20:00 시작·19:00 입장(mxdwn 공연장 상세/BroadwayWorld) → release_time 20:00
- en-zz-top-the-big-one-nashville-20261008 — 10/8 Ascend 정상(9/26→10/8 이동 이미 반영, UCR/TicketNews). 20:00 표기는 재판매 사이트뿐이라 release_time null 유지. 변경 없음
- B-3 링크: 예매처는 직접 열지 않고 언론·공식 소스로 개최 진행 교차 확인 → 죽은 링크로 단정한 것 없음

**남은 것**: 창 안 끝난 항목 중 시제 잔존 후보 약 13건(en-mcr-black-parade-2026-new-york, en-avenged-sevenfold-good-charlotte-belmont-park, en-ariana-grande-eternal-sunshine-london, en-fcukers-fall-tour-grand-rapids, en-silvana-estrada-suaves-lluvias-portland, en-garth-brooks-blame-it-all-roots-denver, en-garth-brooks-blame-it-all-on-my-roots-rosemont, en-katseye-wildworld-tour-london, en-the-band-camino-satellite-music-hall-memphis, en-lupe-fiasco-back-to-basics-cleveland, en-erykah-badu-alchemist-cleveland, en-ministry-hate-to-go-farewell-red-rocks, en-melanie-martinez-hades-the-sacrifice-london) 다음 회차로 이월. 트랙 B 다음 순번: 10/9 개막 항목 중 `updated_at` 없는 것(en-amon-amarth-*-manchester-20261009 등)부터
**운영자 참고**: ① ACL은 `festival_days`가 없어 `hasEventEnded()`가 10/2 기준으로 끝난 것으로 판단 → 2주말(10/9~11) 판매 중인데 예매 버튼이 숨겨지는 상태로 보임. 데이별 라인업이 확인된 데이터가 없어 Auditor가 `festival_days`를 지어 넣지 않음 — 리서처/운영자 판단 필요. ② en-amon-amarth-allfather-awakens-manchester-20261009 / en-amon-amarth-o2-apollo-manchester-20261009 — 같은 날·같은 도시 2건, 중복 의심(병합은 범위 밖). ③ 지난 회차에 남긴 Erykah Badu Hollywood Bowl 중복 2건은 여전히 미병합
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음
**기록 정정**: 이 로그의 첫 push(0cf0f02)에 작업용 임시 파일 혼선으로 10-02 ko 로그가 중복 삽입됐었음 → 바로 다음 커밋에서 정정

---

## 2026-10-02 · ko

로테이션상 ko가 가장 오래된 점검일(2026-09-25)이라 선택. 대상 창: 2026-08-03 ~ 2026-12-01(오늘 ±60일), 창 안 항목 200건(끝난 것 120 / 예정 80). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-10-02). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 AGENTS.md §4-5를 따라 **실제로 고친 24건에만 `updated_at=2026-10-02`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연에 남은 예매 필드 2건(§7대로 `presale`/`general_sale=false` + URL·datetime null): ko-silicagel-syn-the-size-seoul-20260926, ko-takuyakimura-checkpoint-seoul-20260926
- A-3: 창 안 끝난 항목 중 approx=true 없음
- A-4 description 시제 교정 20건(위 2건 포함, 비음원 항목 우선·있는 문장의 시제만 과거형 — 새 사실 추가 없음):
  위 2건 + ko-redoor-memory-seoul-20260926, ko-okf2026-orjet-kpop-festa-20260926("2차 라인업… 공개될 예정이다" → "예정이었다"), ko-crossgene-cross-the-line-20260808("될 전망이다" → "공연으로 기획됐다"), ko-choiyena-isegye-movie-seoul-20260822, ko-janghaneum-i-and-i-seoul-20260822, ko-limyoungwoong-imhero10-20260908, ko-nct127-7th-album-20260824, ko-unchild-tingting-20260902, ko-oneus-first-light-20260923(10월 투어 문장은 아직 미래라 유지), ko-ourbirthday-debut-single-20260819, ko-minzy-new-single-20260928, ko-closeyoureyes-comeback-20260930, ko-rose-new-trick-20260918, ko-lesserafim-made-my-night-20260911, ko-iu-i-byeollobuteo-20260910, ko-pentagon-geopjaengi-20260911, ko-kissoflife-sweat-20260804, ko-artms-hyper-ego-20260807

**트랙 B (임박 점검) — 8건 확인** (10/3 개막 항목 중 `updated_at` 없는 것, 9/25 회차에 본 busan-rock·edc·leehi·postmalone 제외)
- ko-letsrock-festival-2026-20261003 — 10/3~4 난지한강공원 정상, 양일 12:00~21:00(스포츠경향/NOL 티켓). B-4 보강: `release_time` 12:00, `general_sale=true`인데 비어 있던 `general_sale_url` → NOL 티켓 상품 26010980
- ko-andteam-blaze-the-way-encore-seoul-20261003 — 10/3~4 KSPO DOME 정상(스포츠경향/NOL). 변경 없음
- ko-choiyuree-stay-seoul-20261003 — 10/3~4 장충체육관 정상(iMBC/NOL). 이미 지난 예매 오픈 문장 시제만 교정
- ko-leo-muse-fanmeeting-seoul-20261003 — 취소·변경 소식 없음(9/7 포스터 공개 기사). 지난 선예매 문장 시제만 교정
- ko-sandeul-baramgyeol-seoul-20261003 — 10/3 18시·4일 17시 블루스퀘어 정상(NOL). 지난 예매 문장 시제만 교정
- ko-nakajimakento-idol1st-kenty-seoul-20261003 — 10/3~4 올림픽홀 정상(세계일보/스포츠경향). 시작 시각은 확인 못 해 `release_time` null 유지
- ko-persona-live-tour-resonance-seoul-20261003 — 10/3 예스24 라이브홀 정상(Inven Global/RPG Site). 시작 시각 미확인 → 변경 없음
- ko-verivery-give-me-five-seoul-20261003 — 10/3~4 KBS아레나 정상(iMBC/namanecard). 변경 없음
- B-3 링크: 예매처는 샌드박스에서 직접 열지 않고 검색으로 판매·개최 진행 교차 확인 → 죽은 링크로 단정한 것 없음

**남은 것**: A-4 music_release 시제("발매한다/공개한다"류) 약 20건 이월 — ko-dawn-too-much-20260807, ko-kiiikiii-whykiiikiii-20260810, ko-axmxp-hello-axmxp-20260812, ko-astro-mj-right-20260819, ko-atheart-3-4-20260819, ko-kimjaejoong-the-wave-single-20260820, ko-tiffanyyoung-edge-of-calm-20260820, ko-eungaeun-jeonguk-paldo-20260824, ko-tuide-tune-and-play-20260824, ko-kimkitae-namu-gabang-20260826, ko-taemin-phase1-soft-violence-20260831, ko-82major-heat-20260901, ko-shinwonho-super-star-20260902, ko-plave-flame-milet-20260903, ko-evan-death-of-me-20260907, ko-kimheejae-reverb-20260907, ko-soyeon-solo-comeback-20260910, ko-inaminute-midnight-20260909, ko-allhours-unbound-20260910, ko-youngtak-gogo-20260914. 트랙 B 다음 순번: ko-xmf-2026-20261003, ko-youngtak-tak-show5-seoul-20261003, ko-jogwanwoo-autumn-miracle-bucheon-20261004, ko-zaralarsson-midnight-sun-seoul-20261004부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. ko-okf2026 / ko-letsrock / ko-busan-rock 등 다일 페스티벌의 `festival_days` 공란 — 리서처 보강 권장(렛츠락은 3일 나씽 벗 띠브스·넬, 4일 자우림·국카스텐 등 요일별 라인업 공개됨)

---

## 2026-09-30 · ja

로테이션상 ja가 가장 오래된 점검일(2026-09-23)이라 선택. 대상 창: 2026-08-01 ~ 2026-11-29(오늘 ±60일), 창 안 항목 166건(끝난 것 80 / 예정 86). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정. push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 AGENTS.md §4-5를 따라 **실제로 고친 21건에만 `updated_at=2026-09-30`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연에 남은 예매 필드·플래그 정리 5건(§7대로 `presale`/`general_sale=false` + URL·datetime null):
  ja-freckles-japan-tour-2026-20260923(peatix URL이 9/23 도쿄 공연 전용), ja-super-beaver-dome-tour-tokyo-20260923, ja-belle-and-sebastian-tigermilk-tokyo-20260924, ja-belle-and-sebastian-sinister-tokyo-20260925, ja-ringo-ongakusai-2026-20260926(9/27 종료, general_sale=true 잔존)
- A-3: 창 안 끝난 항목 중 approx=true 없음
- A-4 description 시제 교정 20건(위 5건 포함, 있는 문장의 시제만 과거형 — 새 사실 추가 없음):
  위 5건 + ja-babymonster-choom-japan-kyocera-20260922(지난 회차 이월분), ja-glay-yogoreta-eiyu-20260923, ja-number-i-rebon-20260923, ja-benjamin-grosvenor-recital-20260924, ja-jowee-omicil-japan-2026-20260924, ja-befirst-watch-me-20260918, ja-sota-hanamura-kimiwosagashiteta-20260918, ja-crazy-ken-band-nani-20260916, ja-ini-anthem-20260916, ja-tamaki-aska-otoginga-20260916, ja-hosono-yours-sincerely-20260911, ja-ryokushaka-atamago-20260909("収録曲がステージで披露される予定だ" → 투어 개막 사실만 과거형으로 남김), ja-spitz-mishiranu-ito-20260807, ja-yama-mountain-20260811, ja-kimura-takuya-checkpoint-20260812
- 의도적 제외(지난 회차와 동일 사유): ja-nightmare-tour-2026-20260919 / ja-ryokushaka-arena-tour-2026-20260919 — 투어 전체 예매 URL이 남은 일정에 아직 유효

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, 지난 회차 확인분·오늘 리서처가 갱신한 항목 제외)
- ⚠️ **연기 반영**: ja-post-malone-2026-20261006 — 8/27 Live Nation H.I.P.가 10/6 Kアリーナ横浜 공연 연기·전액 환불 발표, 振替日程 미정(Skream!/Billboard/Bandwagon). en·ko 회차와 동일 처리: description 앞에 `[延期]` + 연기 사실, `release_date_approx=true`, `release_time=null`, source_url → Skream! 일본어 기사. **삭제 안 함**
- ja-avenged-sevenfold-tokyo-20260930 — 오늘 SGC HALL ARIAKE 19:00 정상(ローチケ/ticketjam). 변경 없음
- ja-the-cribs-selling-a-vibe-20261002 — 10/2 duo MUSIC EXCHANGE 정상(stereoboard/gigora). 변경 없음
- ja-kai-yoshihiro-homecoming-tour-yokohama-20261003 — 10/3 KT Zepp Yokohama 開場16:00/開演17:00 정상(e+). 변경 없음
- ja-wasuta-zepp-shinjuku-20261004 — 10/4 Zepp Shinjuku 13:30/17:00 2회 공연 정상(チケット流通センター). 변경 없음
- ja-abc-z-the-way-of-love-20260930 — 9/30 발매 확인(Real Sound/HMV/THE FIRST TIMES). 변경 없음
- ja-hinatazaka46-ichaicha-mushi-20260930 — 9/30 발매 확인(THE FIRST TIMES/HMV). 변경 없음
- ja-yamanaka-chihiro-happy-go-lucky-20260930 — **확인 실패**: 검색에서 발매 정보 교차 확인 못 함, source_url(ユニバーサル) 직접 열기도 샌드박스 제한으로 불가. 수정 없이 다음 회차 재확인
- B-3 링크: 예매처 URL은 직접 열지 못해 검색 결과로 판매·개최 진행 교차 확인 → 죽은 링크로 단정한 것 없음

**남은 것**: A-4 시제 후보 약 20건 이월 — ja-bakufu-slump-budokan-20260811, ja-steve-lacy-ss-extra-20260813, ja-motfd-iwaou-20260814, ja-boynextdoor-boom-boom-boom-20260818, ja-abc-z-connection-vol2-20260819, ja-milet-made-of-glass-20260819, ja-nakajima-kento-onigoto-20260819, ja-super-junior-ryeowook-konpeki-20260819, ja-number-i-numbers-ur26-20260825, ja-ikimonogakari-sayonara-lara-20260826, ja-ryo-takaiwa-spectacular-20260826, ja-jaurim-life-tokyo-2026-20260829, ja-sakanaction-toumei-budokan-20260908 등(일부는 오탐일 수 있음 — 다음 회차에 문장 단위로 판단). 트랙 B 다음 순번: ja-kai-yoshihiro-homecoming-complete-edition-20260930, ja-snowman-amenity-20261007, ja-peter-gallway-sahashi-full-circle-20261010부터
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음. ja-rock-in-japan-2026 / ja-ultra-japan-2026의 `festival_days` 공란은 여전(종료 공연)

---

## 2026-09-28 · en

로테이션상 en이 가장 오래된 점검일(2026-09-21)이라 선택. 대상 창: 2026-07-30 ~ 2026-11-27(오늘 ±60일), 창 안 항목 174건(끝난 것 65 / 예정 109). 코드는 손대지 않았고 `data/concerts.en.json`만 수정(파일 상단 `last_updated` 2026-09-28). push 전 `validate-data.mjs` 통과. 지난 회차들과 같이 AGENTS.md §4-5를 따라 **실제로 고친 항목에만 `updated_at=2026-09-28`**, 항목 단위 `last_updated`는 넣지 않음.

**트랙 A (졸업 처리) — 11건**
- A-1/A-2 끝난 공연에 남은 예매 필드·플래그 정리 11건(§7대로 `presale`/`general_sale=false` + URL·datetime null, 전부 concert_tour/festival):
  en-shakira-las-mujeres-ya-no-lloran-madrid-20260918(지난 회차 residency 진행 중이라 보류했던 것 — 10/11 최종일 항목이 별도로 있어 그쪽에 예매 링크가 살아 있으므로 개막일 항목만 정리), en-neil-young-willie-nelson-bridgeport-20260922, en-rebecca-black-exhibitionism-tour-boston-20260923, en-bourbon-and-beyond-2026-20260924(9/27 종료), en-lucinda-williams-worlds-gone-wrong-atlanta-20260924, en-neil-young-willie-nelson-philadelphia-20260924, en-slothrust-dystopian-theatre-tour-boston-20260924, en-icona-pop-ritual-tour-brooklyn-20260925, en-kylie-cantrall-valley-girl-problems-minneapolis-20260925, en-ocean-way-festival-2026-20260926(9/27 종료), en-michelle-branch-everywhere-back-again-seattle-20260927
- A-3: 창 안 끝난 항목 중 approx=true 없음
- A-4 description 시제: 위 11건의 해당 공연 서술만 과거형으로(투어 전체의 남은 일정 서술은 현재형 유지). 새 사실 추가 없음

**트랙 B (임박 점검) — 8건 확인**
- ⚠️ **연기 반영**: en-post-malone-big-stadium-seoul-20261002 — 8/27 아시아·오세아니아 일정 일괄 연기, 새 일정 미발표, 전액 환불(Korea Herald/경향신문/TicketNews). ko 9/25 회차와 동일 처리: description 앞에 `[Postponed]` + 연기 사실, `release_date_approx=true`, `general_sale=false`·URL·datetime null, source_url → Korea Herald 기사. **삭제 안 함**
- en-erykah-badu-alchemist-hollywood-bowl-20260929 / en-erykah-badu-alchemist-los-angeles-20260929 — 9/29 Hollywood Bowl 정상, 20:00 시작(Hollywood Bowl 공식/KCRW) → release_time 20:00. ⚠️ **확인 필요**: Bowl 공식 공연명은 "Lauren Halsey's emajendat"이고 게스트가 DJ Pee .Wee(Anderson .Paak)·Flea 등 — 두 항목 description의 Smino/De La Soul 서포트 서술은 공식 페이지에서 확인 안 됨(수정 안 함). 또한 **두 항목은 같은 날·같은 공연장·같은 아티스트의 중복**으로 보임 — 병합은 Auditor 범위 밖이라 운영자/리서처 판단 필요(AGENTS.md 중복 병합 규칙)
- en-audrey-hobert-staircase-to-stardom-brooklyn-20260929 — 9/29 Brooklyn Paramount 정상, 19:00(Live Nation/Consequence Live/SeatGeek) → release_time 19:00
- en-rush-fifty-something-houston-20261001 — 10/1 Toyota Center 정상, 19:30(Hoodline/Toyota Center/KHOU) → release_time 19:30, "go on sale Sept 4" → "went on sale"
- en-schoolboy-q-blank-face-10-years-atlanta-20261001 — 10/1 Tabernacle 투어 개막 정상, 20:00(Ticketmaster/Fusicology) → release_time 20:00
- en-ringo-starr-all-starr-band-queens-20261001 — 10/1 Forest Hills Stadium 정상, 19:00(AXS/QNS) → release_time 19:00
- en-sugarland-ride-or-die-st-augustine-20261001 — 10/1 투어 개막 정상(Pollstar/Taste of Country). 시작 19:00 표기가 있으나 교차 확인 부족해 release_time은 null 유지. 변경 없음
- B-3 링크: 예매처는 직접 열지 않고 언론·공식 소스로 개최 진행 교차 확인 → 죽은 링크로 단정한 것 없음

**남은 것**: 창 안 끝난 항목 중 미래시제 잔존 후보(en-djo-summer-tour-richmond, en-foo-fighters-take-cover-detroit, en-mamamoo-2026-us-reunion-tour-belmont-park, en-bts-world-tour-arirang-arlington, en-harry-styles-msg-residency, en-garth-brooks-* 등 약 20건) 다음 회차로 이월. 트랙 B 다음 순번: en-austin-city-limits-festival-20261002부터
**운영자 참고**: Erykah Badu Hollywood Bowl 중복 2건 병합 검토. 9/28 기준 en 파일은 9/25 이후 리서처 갱신이 없었음
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음

---

## 2026-09-25 · ko

로테이션상 ko가 가장 오래된 점검일(2026-09-18)이라 선택. 대상 창: 2026-07-27 ~ 2026-11-24(오늘 ±60일), 창 안 항목 186건(끝난 것 115 / 예정 71). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정(파일 상단 `last_updated` 2026-09-25). push 전 `validate-data.mjs` 통과. 지난 ja 회차와 같이 AGENTS.md §4-5를 따라 **실제로 고친 항목에만 `updated_at=2026-09-25`**, 항목 단위 `last_updated`는 넣지 않음(트랙 B 중복 방지는 이 로그 목록으로 대신).

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연에 남은 예매 필드 2건(§7대로 `presale`/`general_sale=false` + URL·datetime null): ko-izna-who-dat-girl-seoul-20260919, ko-vaundy-horo-seoul-20260919
- A-3: 창 안 끝난 항목 중 approx=true 없음
- A-4 description 시제 교정 20건(위 2건 포함, 비(非)음원 항목 우선·있는 문장의 시제만 과거형으로 — 새 사실 추가 없음):
  위 2건 + ko-axmxp-x-verse-seoul-20260919, ko-chomingyu-mono-drama-sweet-escape-seoul-20260919, ko-kimyongbin-serenade-seoul-20260919(이미 [취소됨] — "연다"→"열 예정이었다", 환불 "된다"→"됐다"), ko-haha-fan-concert-seoul-20260913, ko-wayv-born-this-way-seoul-20260912, ko-leejunho-autumn-note-seoul-20260912, ko-jeongeunji-summer-i-concert-20260912, ko-isul-live-festival-2026-20260912, ko-johnpark-break-seoul-20260911, ko-evan-debut-showcase-seoul-20260907, ko-parkeunbin-eun-iverse-20260905, ko-kimyoona-coffee-and-cigarette-20260905, ko-fromis9-tomorrow-glow-seoul-20260904, ko-leesu-dsotm-seoul-20260829, ko-kimjaejoong-the-wave-seoul-20260829, ko-jaypark-serenades-body-rolls-replay-seoul-20260829, ko-infinite-mudaejiphoe-v-incheon-20260829, ko-waterbomb-sokcho-2026-20260822

**트랙 B (임박 점검) — 8건 확인** (9/18 회차에 본 okf·boynextdoor·closeyoureyes, 9/23 리서처가 고친 takuyakimura 제외)
- ⚠️ **연기 확인**: ko-postmalone-big-stadium-tour-seoul-20261002 — 8/27 아시아·오세아니아 투어 일괄 조정으로 서울 공연 잠정 연기, 새 일정 미발표, 전액 환불(Korea Herald/경향신문/데일리안/TicketNews). → description 앞에 `[연기됨]` + 연기 사실 추가, `release_date_approx=true`(10/2는 임시값), `general_sale=false`·`general_sale_url=null`(판매 종료). **삭제 안 함**
- ⚠️ **B-2 해제(날짜 대폭 변경)**: ko-tunexx-comeback-20260930 — 실제로는 **9월 2일 18시** 미니 2집 'BLUE MODE' 발매(총 4곡, 엑스포츠뉴스/스포츠경향/톱스타뉴스/벅스). release_date 2026-09-02·approx=false·release_time 18:00·name·description·source_url 갱신. **id는 `-20260930` 그대로 둠**(id 변경은 링크 깨짐 위험 — 운영자 판단 필요)
- ko-minzy-new-single-20260928 — B-4 보강: 싱글명 'Calling'(3곡), 9/28 18시 발매 확인(Korea JoongAng Daily/일간스포츠/allkpop) → name·description·release_time 갱신
- ko-edc-korea-2026-20261003 — 10/3~4 인스파이어 정상. description의 "추석 연휴"는 사실 오류(개천절 연휴)라 교정, "1차 라인업 순차 공개 중" → 확정 헤드라이너(DJ 스네이크·티에스토·피셔·알록, 톱스타뉴스/공식) 반영
- ko-leehi-hibiscus-garden-live-20261003 — 10/3 18시 정상, 국내 예매분 매진(엑스포츠뉴스/네이트) → 티켓 문장 시제·매진 반영
- ko-silicagel-syn-the-size-seoul-20260926 — 9/26 18시·27 17시 KSPO DOME 정상(NOL 티켓/엑스포츠뉴스). 변경 없음
- ko-redoor-memory-seoul-20260926 — 9/26~27 올림픽홀 전석 매진·정상(뉴스핌/톱스타뉴스). 변경 없음
- ko-busan-rock-festival-20261002 — 10/2~4 삼락생태공원 정상(공식/뉴스컬처). 변경 없음. 참고: 최종 99팀·리버틴즈 마지막 헤드라이너 확정 — description의 "2차 라인업 18개 팀" 서술이 낡았고 festival_days 비어 있음 → 리서처 보강 권장
- B-3 링크: 예매처(인터파크 등)는 샌드박스에서 직접 열지 않고 검색으로 판매·개최 진행 교차 확인 → 죽은 링크로 단정한 것 없음

**남은 것**: A-4 music_release 시제("발매한다/돌아온다/공개한다"류) 약 40건 이월, 비음원 ko-redvelvet-a-day-in-red-and-velvet-20260731·ko-crossgene-cross-the-line·ko-choiyena-isegye-movie·ko-janghaneum-i-and-i·ko-nflying-into-rem-busan·ko-kodaline 시제 이월
**운영자 참고**: 포스트 말론·튜넥스 변경에 맞춰 `content/`의 관련 글(2026-10-first-weekend-clash.ko.md, 2026-fall-overseas-pop-top6.ko.md, 2026-09-comeback-album-picks.ko.md, rookie-first-stages-202609.ko.md, news/2026-09-21-10월-미리보기.ko.md 등)이 여전히 예정대로 서술했을 수 있음 — Auditor 쓰기 범위 밖이라 미수정. en 파일에도 포스트 말론 항목이 있으면 en 회차에서 연기 반영 필요. 또한 이번 회차 로그 커밋(0b43160)에 샌드박스의 다른 작업 임시 파일이 잘못 섞여 들어가 바로 다음 커밋으로 원복함(강제 push 없음)
**리서처 참고(추가 안 함)**: 신규 미등록 공연 발견 없음

---

## 2026-09-23 · ja

로테이션상 ja가 가장 오래된 점검일(2026-09-14)이라 선택. 대상 창: 2026-07-25 ~ 2026-11-22(오늘 ±60일), 창 안 항목 150건(끝난 것 74 / 예정 76). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정. push 전 `validate-data.mjs` 통과(파일 상단 `last_updated` 오늘로 갱신).

⚠️ 운영 메모: AUDITOR.md는 "확인한 항목의 `last_updated`를 오늘로" 하라지만, AGENTS.md(3517bed 이후)는 **항목 단위 `last_updated` 금지**, §4-5는 **실제로 고친 항목에만 `updated_at`**이다. 오늘 JA 리서처도 항목 내 `last_updated`를 제거했다. 그래서 이번 회차는 AGENTS.md를 따라 **고친 20건에만 `updated_at=2026-09-23`**을 넣었고, 트랙 B에서 확인만 한 항목엔 아무 필드도 넣지 않았다. 트랙 B 중복 방지는 이 로그의 확인 목록으로 대신함 → **AUDITOR.md 14번 규칙 정리 필요(운영자 참고)**.

**트랙 A (졸업 처리) — 20건** (상한 20 도달)
- A-1/A-2 끝난 공연에 남은 예매 필드·플래그 정리 4건(§7 표대로 `presale`/`general_sale=false` + URL·datetime null, 전부 concert_tour):
  ja-epica-japan-tour-2026-20260914(9/15 대阪 포함 종료), ja-the-weeknd-2026-20260919(9/20 종료), ja-motoharu-sano-in-and-out-osaka-20260922, ja-super-beaver-dome-tour-tokyo-20260922(9/23 공연은 별도 항목 존재)
- A-3: 창 안 끝난 항목 중 approx=true 없음
- A-4 description 시제 교정 20건(위 4건 포함, 있는 문장의 시제만 과거형으로 — 새 사실 추가 없음):
  위 4건 + ja-lynch-ignite-the-climax-yokohama-20260904, ja-hinatazaka46-hinata-fes-2026-20260905, ja-kato-kuniko-reich90-meguro-20260905, ja-seikima-ii-great-black-mass-tokyo-20260905, ja-hosono-haruomi-prelude-20260902, ja-choi-yuree-concert-in-japan-20260830, ja-sukiyaki-tokyo-lindigo-20260825, ja-steve-lacy-ss-extra-20260813, ja-flo-japan-tour-2026-20260831, ja-spellbound-bbs-kabukicho-20260824, ja-jisung-our-scene-20260918, ja-suzuki-masayuki-martini-tokyo-20260922, ja-tentaka-matsuri-2026-20260919, ja-ultra-japan-2026-20260919, ja-rock-in-japan-2026-20260912, ja-fukuyama-masaharu-dome-2026-20260805
- 의도적 제외(투어 전체를 다루는 항목이라 예매 링크가 남은 일정에 아직 유효):
  - ja-nightmare-tour-2026-20260919(11/22까지 투어, eplus 투어 URL), ja-ryokushaka-arena-tour-2026-20260919(12/6까지, ぴあ 번들 URL) — 코드상 release_date 기준 "종료"지만 URL을 지우면 살아 있는 예매를 없애는 셈. 운영 판단 필요
  - ja-babymonster-choom-japan-kyocera-20260922 — 9/22·23 2days, **오늘(9/23) 공연 진행일**이라 제외. 다음 회차에 시제 교정
  - ja-boynextdoor-knock-on-vol2-japan-20260821 — 10/11까지 투어 서술, 제외

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, 9/14 회차에 이미 본 freckles·number-i 제외). 8건 모두 공식·예매처·언론 소스로 정상 개최/발매 확인, 취소·연기 없음, approx 임박 항목 없음:
- ja-glay-yogoreta-eiyu-20260923 — 64th 싱글 9/23 발매 확인(GLAY 공식/타워레코드/新潟日報)
- ja-super-beaver-dome-tour-tokyo-20260923 — 도쿄돔 9/23 18:00 정상, 전 공연 매진·WOWOW 11월 방송(WOWOW/ぴあ)
- ja-belle-and-sebastian-tigermilk-tokyo-20260924 / ja-belle-and-sebastian-sinister-tokyo-20260925 — Kanadevia Hall 9/24·25 개장18:00/개연19:00 정상(クリエイティブマン/e+/Rolling Stone Japan). 참고: 일부 매체는 요금을 "税別"로 표기, 데이터는 "税込" — 공식 확인 못 해 수정 안 함
- ja-benjamin-grosvenor-recital-20260924 — 浜離宮朝日ホール 9/24 19:00 정상(홀 공식 이벤트 페이지/ぴあ)
- ja-jowee-omicil-japan-2026-20260924 — WALL&WALL 9/24 정상(CDJournal/MUSIC TRIBUNE). release_time은 확인 못 해 null 유지
- ja-ringo-ongakusai-2026-20260926 — 9/26·27 アルプス公園 정상, 개장9:00/개연10:00/폐연20:30(공식/松本市)
- ja-sakanaction-toumei-glion-arena-kobe-20260929 — 9/29·30 정상(TOTTEI 공식/e+/サカナクション 공식)
- B-3 링크: 샌드박스 fetch가 예매처 URL(eplus 등)을 직접 열지 못함 → 검색 결과로 해당 페이지·판매 진행 교차 확인, 재확인 원칙대로 죽은 링크로 단정하지 않고 유지
- B-4: 확인 가능한 신규 값 없음(지어내지 않음)

**남은 것**: A-4 music_release 시제("リリースする/される"류) 약 15건 — ja-ballistik-boyz-saku, ja-befirst-bruce-wayne, ja-spitz-mishiranu-ito, ja-yama-mountain, ja-kimura-takuya-checkpoint, ja-motfd-iwaou, ja-boynextdoor-boom-boom-boom, ja-milet-made-of-glass, ja-nakajima-kento-onigoto, ja-ikimonogakari-sayonara-lara, ja-ryokushaka-atamago, ja-hosono-yours-sincerely, ja-crazy-ken-band-nani, ja-ini-anthem, ja-tamaki-aska-otoginga, ja-befirst-watch-me, ja-sota-hanamura-kimiwosagashiteta — 다음 회차 이월. babymonster 0922 시제도 다음 회차.
**리서처 참고(추가·수정 안 함)**:
- ja-rock-in-japan-2026-20260912: 9/14 회차 플래그 그대로 `festival_days` 비어 있음(5일 개최 9/12~21). 이제 전 일정 종료라 화면 피해는 없어졌으나 일자별 라인업은 여전히 미등록
- ja-ultra-japan-2026-20260919: `festival_days: null` 그대로(2일 개최, 종료)
- 투어 전체를 한 항목에 담은 경우(nightmare·ryokushaka·boynextdoor) 첫날 기준으로 "종료" 처리되어 남은 공연이 예정 목록에서 빠짐 — 공연별 분리 또는 festival_days식 처리 검토 권장

---

## 2026-09-21 · en

로테이션상 en이 가장 오래된 점검일(2026-09-11)이라 선택. 대상 창: 2026-07-23 ~ 2026-11-20(오늘 ±60일), 창 안 항목 154건(끝난 것 60 / 예정 94). 코드는 손대지 않았고 `data/concerts.en.json`만 수정. push 전 `validate-data.mjs` 통과(파일 상단 `last_updated`도 오늘로 갱신).

**트랙 A (졸업 처리) — 9건** (상한 20 이내)
- A-1/A-2 끝난 공연에 남은 예매 필드·플래그 정리(§7 표대로 `presale`/`general_sale=false` + 관련 URL·datetime null). 전부 concert_tour/festival이라 `music_release` 예외 해당 없음:
  - en-bigbang-2026-world-tour-east-rutherford-20260911 (general_sale_url null)
  - en-charli-xcx-music-fashion-film-philadelphia-20260911 (presale/general_sale URL·datetime null)
  - en-phoebe-bridgers-lost-tour-indianapolis-20260914 (general_sale_url·datetime null)
  - en-jon-pardi-gamblin-man-richmond-20260917 (presale_datetime·general_sale URL·datetime null)
  - en-riot-fest-2026-20260918 (general_sale=false, riotfest.org URL null)
  - en-erykah-badu-alchemist-queens-20260918 (general_sale=false)
  - en-erykah-badu-alchemist-forest-hills-20260918 (general_sale=false, ticketmaster URL null)
  - en-melanie-martinez-hades-the-sacrifice-london-20260911 (general_sale_url null)
- A-3 (release_date_approx 미해제): 창 안 끝난 항목 중 approx=true 없음 — 처리 없음
- A-4 description 시제 교정: 위 8건 + festival 1건(en-lollapalooza-2026-20260730)에서 끝난 공연인데 남은 현재·미래 표현("brings/opens/launches/returns/headline/play/are waitlisted…")의 **시제만** 과거형으로 교정. 새 사실 추가 없음. 락페스티벌 라인업 동사(lead/headline/close→led/headlined/closed) 포함
- ⚠️ en-shakira-...-madrid-20260918은 general_sale=true·URL 있으나 **12일 residency(9/18 개막, 진행 중)**라 판단해 졸업 처리 제외 — 지난 공연으로 오판하면 살아 있는 예매를 죽이는 셈. 다음 회차 창 안에서 재판정

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, last_updated 오래된/미기록 우선). 8건 모두 공식·언론·예매처 소스로 정상 개최/발매 확인, 취소·연기 없음. 전부 last_updated=2026-09-21 갱신:
- en-neil-young-willie-nelson-bridgeport-20260922 — 9/22 19:00 Hartford HealthCare Amphitheater 정상, Ty Myers 서포트(Consequence/TicketNews/Spotify). **B-4 보강**: release_time 미기입 → 19:00 확정
- en-rebecca-black-exhibitionism-tour-boston-20260923 — 9/23 20:00 Royale 투어 개막 정상(AXS/BrooklynVegan/Pollstar). **B-4 보강**: release_time 미기입 → 20:00 확정
- en-lucinda-williams-worlds-gone-wrong-atlanta-20260924 — 9/24~25 Variety Playhouse 2일 정상(Pollstar/Glide/Consequence)
- en-slothrust-dystopian-theatre-tour-boston-20260924 — 9/24 20:00 Royale 정상, 신보 발매 확인(AXS/SLR Magazine). general_sale_url(axs) 유효
- en-neil-young-willie-nelson-philadelphia-20260924 — 9/24 Highmark Mann Center, Bridgeport과 함께 발표된 2회차 중 하나로 정상(Consequence/TicketNews)
- en-icona-pop-ritual-tour-brooklyn-20260925 — 9/25 Baby's All Right 정상, Ritual 발매 후 투어(mxdwn/Pollstar/DoNYC)
- en-kylie-cantrall-valley-girl-problems-minneapolis-20260925 — 9/25 The Fillmore 투어 개막 정상(Ticketmaster/Consequence/Pollstar), 기존 release_time 19:00 유지
- en-brandi-carlile-returning-to-myself-sad-gay-version-20260925 — 9/25 Interscope/Lost Highway 디럭스 발매 확정(Universal Music/JamBase/Consequence)
- B-3 링크: 예매처(Ticketmaster/AXS/Live Nation 등)는 로봇 차단·매진 표시가 잦아 직접 열지 않고 언론·공식 소스로 개최·판매 진행을 교차 확인 → 재확인 원칙대로 죽은 링크로 단정하지 않고 유지

**남은 것**: 순수 A-4 후보(끝난 항목 중 미래시제만 남은 레코드)가 창 안에 더 있을 수 있으나 상한·정확도 관리를 위해 다음 회차로 이월(조건 자기서술적). en-shakira residency 종료 여부 다음 회차 재판정
**리서처 참고(추가·수정 안 함)**: 점검 범위(±60일)에서 신규 미등록 공연 발견 사항 없음

---

## 2026-09-18 · ko

로테이션상 ko가 가장 오래된 점검일(2026-09-09)이라 선택. 대상 창: 2026-07-20 ~ 2026-11-17(오늘 ±60일), 창 안 항목 171건(끝난 것 108 / 예정 63). 코드는 손대지 않았고 `data/concerts.ko.json`만 수정. push 전 `validate-data.mjs` 통과.

**트랙 A (졸업 처리) — 16건** (상한 20 이내)
- A-1 끝난 공연에 남은 예매 필드 정리 16건 — `general_sale_url`/`presale_url`/`*_datetime`가 "아직 판매 중" 모양(마감일 없이)으로 남은 값을 `presale`/`general_sale=false` + 관련 URL·datetime null 처리(§7 표대로). 전부 concert_tour/fanmeeting이라 `music_release` 예외 해당 없음:
  ko-psy-heumppuck-show-2026-20260801, ko-aespa-synk-complaexity-seoul-20260807, ko-higedandism-asiatour-seoul-20260808,
  ko-kodaline-farewell-tour-seoul-20260812, ko-hyeonyeokgawang-family-festival-seoul-20260822, ko-nflying-into-rem-gwangju-20260822,
  ko-jeonyujin-twenty-one-20260829, ko-limyoungwoong-imhero-stadium2-20260904, ko-honggyeongmin-medalist-september-seoul-20260905,
  ko-sungsikyung-with-friends-20260905, ko-backnumber-grateful-yesterdays-seoul-20260912, ko-crush-zzinbombting-crush-farm-seoul-20260912,
  ko-hyunjae-the-present-for-you-seoul-20260912, ko-plave-keep-it-manic-incheon-20260912, ko-riize-ch-riize-on-air-20260912,
  ko-wax-3579-autumn-seoul-20260913
- A-2 예매 플래그 잔존: 위 16건에 포함(개별 추가 없음). 창 안 끝난 항목 중 별도 플래그 잔존 0건
- A-3 (release_date_approx 미해제): 끝난 항목 중 approx=true 없음 — 처리 없음
- A-4 description 시제 교정: 위 16건과 동일 레코드에서 함께 처리(별도 항목 카운트 없음). 끝난 공연인데 "연다/열린다/돌아온다/진행한다/시작된다/이어진다" 등 미래·현재 표현으로 남은 문장의 **시제만** 과거형으로 교정. 새 사실 추가 없음. backnumber의 "현재도 판매가 진행 중이다"처럼 사실과 어긋난 현재 상태 서술은 제거
- 이번 회차는 A-1(웹 확인 불필요·객관적)에 집중. 순수 A-4 후보(끝난 항목 중 미래시제만 남은 레코드)가 다수 남아 있으나 상한·정확도 관리를 위해 다음 회차로 이월(조건이 자기서술적이라 다시 잡힘)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, last_updated 오래된/미기록 우선). 8건 모두 공식·언론·예매처 소스로 정상 진행 확인, 취소·연기 없음. 전부 last_updated=2026-09-18로 갱신:
- ko-nct127-neocity-redline-seoul-20260918 — 9/18~20 KSPO DOME 3회차 전석 매진, 정상 개최(스포츠월드/멜론티켓/kpop.fandom)
- ko-vaundy-horo-seoul-20260919 — 9/19~20 인스파이어 아레나 첫 내한 정상(YTN/텐아시아)
- ko-axmxp-x-verse-seoul-20260919 — 9/19~20 NOL 씨어터 합정 데뷔 첫 단독 정상(스타뉴스/톱스타뉴스)
- ko-chomingyu-mono-drama-sweet-escape-seoul-20260919 — 9/19~20 블루스퀘어 전석 매진 정상(스타뉴스/스포츠경향)
- ko-okf2026-orjet-kpop-festa-20260926 — 9/26~27 킨텍스 개최, 1차 라인업 확인(전자신문/스타뉴스/예스24)
- ko-boynextdoor-home-repackage-20260928 — 9/28 18시 리패키지 발매 확정. **B-4 보강**: 미공개였던 앨범명·타이틀곡 확정(HOME: DELUXE / 타이틀 'ANIMAL', 지코 참여, 총 14곡) → name·description·release_time 갱신(MK스포츠/스포츠경향/뉴스핌)
- ko-tunexx-comeback-20260930 — **B-2 확인 실패**: "9월 컴백" 발표만 있고 정확한 발매일·앨범 정보 여전히 미공개(파이낸셜뉴스/스타뉴스/뉴스1) → release_date_approx=true 그대로 유지, 임시값 9/30 보존. 다음 회차 재확인
- ko-closeyoureyes-comeback-20260930 — **B-2 해제**: 미니 4집 '256th Note' 9/30 18시 발매 확정(스타뉴스 9/8·9/10·9/14 등 복수 출처) → release_date_approx=false, release_time=18:00, name·description 갱신. 같은 날 20시 온·오프라인 컴백 라이브
- B-3 링크: 예매처(인터파크/NOL 등)는 로봇 차단·매진 표시가 잦아 직접 열지 않고 언론·공식 소스로 판매·개최 진행을 교차 확인 → 재확인 원칙대로 죽은 링크로 단정하지 않고 유지

**남은 것**: 트랙 A 순수 A-4 후보 다수 이월(상한 여유는 있었으나 A-1 우선 처리). ko-tunexx 발매일 다음 회차 재확인 필요
**리서처 참고(추가·수정 안 함)**: 점검 범위(±60일)에서 신규 미등록 공연 발견 사항 없음

---

## 2026-09-14 · ja

ja 첫 회차. 로테이션상 ja가 미점검(가장 오래됨)이라 선택. 대상 창: 2026-07-16 ~ 2026-11-13(오늘 ±60일), 창 안 항목 133건(끝난 것 60 / 예정 73). 코드는 손대지 않았고 `data/concerts.ja.json`만 수정. push 전 `validate-data.mjs` 통과.

**트랙 A (졸업 처리) — 17건** (상한 20 이내)
- A-1 끝난 공연에 남은 예매 필드 정리 9건 — `general_sale_url`/`presale_url`/`*_datetime` 등 "아직 판매 중" 모양으로 남은 값을 `presale`/`general_sale=false` + 관련 URL·datetime을 null 처리(§7 표대로). `music_release`는 제외:
  ja-fukuyama-masaharu-dome-2026-20260805, ja-david-byrne-ss-extra-20260813, ja-holly-humberstone-ss-extra-20260813,
  ja-summer-sonic-2026-20260814, ja-jon-spencer-ss-extra-20260818, ja-super-junior-ryeowook-konpeki-20260819,
  ja-boynextdoor-knock-on-vol2-japan-20260821, ja-flo-japan-tour-2026-20260831, ja-journey-2026-20260901
- A-2 예매 플래그 잔존: 위 9건에 포함(개별 추가 없음)
- A-3 (release_date_approx 미해제): 끝난 항목 중 approx=true 없음 — 처리 없음
- A-4 description 시제 교정 12건(있는 문장의 시제만 과거형으로, 새 사실 추가 없음) — 위 A-1과 겹치는 4건(fukuyama·summer-sonic·super-junior-ryeowook·journey) + 신규 8건:
  ja-augusta-camp-2026-20260815, ja-jaurim-life-tokyo-2026-20260829, ja-treasure-the-stage-20260905,
  ja-number-i-numbers-ur26-20260825, ja-ko1keyz-1st-fanmeeting-20260821, ja-abc-z-connection-vol2-20260819,
  ja-spellbound-bbs-kabukicho-20260824, ja-sakanaction-toumei-osakajo-hall-20260912
  (개최/출연/발매/예매 개시 등 "開催される·行われる·出演する·スタートする·期待が高まっている" → 과거형·상태 정리)
- 트랙 A 손댄 실 항목 수: 17건(A-1 9 + A-4 신규 8). 오탐으로 판단해 미수정: ja-creator-dream-fes-2026-20260730(이미 과거형), CTA 3건(이미 "行った/行われた" 과거 서술)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, last_updated 없는 항목 우선). 8건 모두 공식·예매처·언론 소스로 정상 진행 확인, 취소·연기·approx 임박 없음. 전부 last_updated=2026-09-14로 갱신:
- ja-epica-japan-tour-2026-20260914 — LIQUIDROOM 공식 페이지 "〈振替公演〉"로 9/14 개최 확인(2025-12 공연이 건강상 이유로 이 날짜로 연기된 것, 추가 취소 아님)
- ja-crazy-ken-band-nani-20260916 — 앨범 『何？』 9/16 발매 진행(유니버설/HMV)
- ja-jisung-our-scene-20260918 — 9/18 東京 せたがやイーグレットホール 정상(チケプラ/ぴあ)
- ja-the-weeknd-2026-20260919 — ベルーナドーム 9/19·20 정상, 9/20 SOLD OUT(유니버설/ライブネーション)
- ja-ultra-japan-2026-20260919 — お台場 9/19·20 개최, 일자별 라인업 발표 확인(공식/L-tike)
- ja-freckles-japan-tour-2026-20260923 — 青山月見ル君想フ 9/23 정상(Peatix/BIG ROMANTIC)
- ja-number-i-rebon-20260923 — 싱글 9/23 발매 진행(타워/HMV/Mikiki)
- ja-abc-z-the-way-of-love-20260930 — 앨범 9/30 발매 진행(CDJournal/음악나탈리), 선행 배급 「三茶のシスター」 9/23
- B-2(approx 임박): 해당 없음(8건 모두 approx=false)
- B-3 링크: 예매·공식 링크는 provenance/로봇 차단으로 일부 직접 열지 못했으나 검색으로 판매·개최 진행 확인 → 재확인 원칙대로 죽은 링크로 단정하지 않고 유지

**남은 것**: 트랙 A 상한 여유 있었음(17/20). A-4 music_release 시제(ja-befirst-bruce-wayne·ja-boynextdoor-boom-boom-boom·ja-ikimonogakari-sayonara-lara·ja-ryokushaka-atamago 등 "リリースする"류)는 우선순위가 낮아 다음 회차로 이월.
**리서처 참고(추가·수정 안 함)**:
- ja-rock-in-japan-2026-20260912: 실제 5일 개최(9/12·13·19·20·21, 총 115組)인데 `festival_days`가 비어 있어 코드가 release_date(9/12) 기준으로 **이미 종료**로 판단 → 9/19~21 잔여 일정이 "예정"에서 빠지고 offers/sitemap도 종료 처리됨. 일자별 라인업 채우기는 리서처 몫이라 손대지 않음(감사자가 라인업을 지어내는 건 금지). **시급한 데이터 정합성 이슈로 플래그**.
- ja-ultra-japan-2026-20260919: 2일 개최(9/19·20)인데 `festival_days: null`. 아직 예정이라 종료 오판은 없으나 9/20 이후 같은 문제 발생 소지 — 라인업 등록 권장.

---

## 2026-09-11 · en

en 첫 회차. 대상 창: 2026-07-13 ~ 2026-11-10 (오늘 ±60일). 창 안 항목 133건(끝난 것 43 / 예정 90).
로테이션상 en이 미점검(가장 오래됨)이라 선택. 코드는 손대지 않았고 `data/concerts.en.json`만 수정.

**트랙 A (졸업 처리) — 17건** (상한 20건 이내, A-3·A-4 해당 없음)
- 끝난 공연에 남은 예매 필드 정리(A-1·A-2) 17건 — `general_sale_url`/`presale_datetime`/`general_sale_datetime` 등 "아직 판매 중" 모양으로 남은 값을 null 처리. `isTicketingLiveNow()`가 마감일 없는 과거 `*_datetime`을 "예매중"으로 띄우던 항목 다수 포함(코드 CTA는 `hasEventEnded`로 이미 막혀 있으나 목록/캘린더 "예매중" 배지는 이 함수를 씀 → 데이터를 사실과 맞춤):
  en-enhypen-blood-saga-oakland-20260728, en-lollapalooza-2026-20260730, en-djo-summer-tour-richmond-20260731,
  en-rush-fifty-something-new-york-20260801, en-foo-fighters-take-cover-detroit-20260806, en-mcr-black-parade-2026-new-york-20260809,
  en-avenged-sevenfold-good-charlotte-belmont-park-20260810, en-bon-jovi-forever-tour-edinburgh-20260828,
  en-fcukers-fall-tour-grand-rapids-20260901, en-silvana-estrada-suaves-lluvias-portland-20260903,
  en-garth-brooks-blame-it-all-roots-denver-20260904, en-lupe-fiasco-back-to-basics-cleveland-20260910(general_sale=true→false 포함),
  en-the-band-camino-satellite-music-hall-memphis-20260904, en-garth-brooks-blame-it-all-on-my-roots-indianapolis-20260820,
  en-bad-bunny-cerramos-en-casa-san-juan-20260822, en-bad-bunny-cerramos-en-casa-san-juan-20260823, en-katseye-wildworld-tour-london-20260904
- A-3(release_date_approx 미해제): 끝난 항목 중 approx=true 없음 — 처리 없음
- A-4(description 시제): 끝난 항목 description은 이미 과거형. 오탐 2건 확인 후 미수정 —
  en-morgan-wallen-been-by-now-20260724("will-they-won't-they" 관용구), en-lil-uzi-vert-maverick-almost-forever-20260731("scheduled ... was scrapped" 과거 서술)

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, last_updated 오래된 순)
- 취소·연기 없음. 8건 모두 공식·예매처 소스로 정상 진행 확인, last_updated 오늘로 갱신:
  en-bigbang-2026-world-tour-east-rutherford-20260911(MetLife 9/11 20:00 정상, Ticketmaster 판매중),
  en-charli-xcx-music-fashion-film-philadelphia-20260911(Xfinity Mobile Arena 투어 개막 9/11 20:00 정상),
  en-garth-brooks-blame-it-all-on-my-roots-rosemont-20260911(Allstate Arena 9/11 20:00 정상),
  en-melanie-martinez-hades-the-sacrifice-london-20260911(The O2 9/11 정상),
  en-chrome-sparks-ball-of-light-20260911(앨범 9/11 발매 확정, music_release),
  en-phoebe-bridgers-lost-tour-indianapolis-20260914(Gainbridge Fieldhouse 9/14 19:30 정상, last_updated 없던 항목),
  en-ministry-hate-to-go-farewell-red-rocks-20260915(Red Rocks 9/15 정상),
  en-erykah-badu-alchemist-cleveland-20260915(Jacobs Pavilion 9/15 20:00 정상, De La Soul 동반)
- B-2(approx 임박): 해당 없음(8건 모두 approx=false)
- B-4(빈 필드 보강): release_time 2건 채움(출처 2건 일치) —
  en-melanie-martinez-...-20260911 → 18:30(Live Nation·AXS), en-erykah-badu-alchemist-cleveland-20260915 → 20:00(Jacobs Pavilion·SeatGeek)
- 링크: bigbang·charli·melanie·phoebe의 general_sale_url(Ticketmaster/AXS)은 provenance 제한으로 직접 열지 못했으나 검색으로 판매 진행 확인 → §B-3 재확인 원칙대로 죽은 링크로 단정하지 않고 유지

**남은 것**: 트랙 A 상한 여유 있었고 A-1/A-2 해당 항목 전부 처리(17건). 추가 대기 없음.
**리서처 참고(추가·수정 안 함)**:
- en-bigbang-2026-world-tour-east-rutherford-20260911: `platforms`에 East Rutherford(MetLife)와 Oakland Coliseum 두 도시 공연장이 함께 들어 있음 — 날짜별 항목 분리 여부는 리서처 판단
- 공연장 표기 다수가 "Venue, City, ST" 형식이라 §4-5 괄호 규칙과 어긋남(예: "Gainbridge Fieldhouse, Indianapolis, IN") — 공연장 모아보기 색인에 영향 가능, 표기 통일은 리서처/운영 몫

---

## 2026-09-09 · ko

첫 회차라 `AUDIT.md`를 새로 만들었다. 로테이션 규칙상 다음 순번은 en(미점검) → ja.
대상 창: 2026-07-11 ~ 2026-11-08 (오늘 ±60일). 창 안 항목 151건(끝난 것 84 / 예정 67).

**트랙 A (졸업 처리) — 20건** (상한 20건 도달, 나머지는 다음 회차로)
- 예매 필드/URL 정리(A-1·A-2) 12건 — 끝난 공연에 남아 있던 `general_sale_url`(일부 `presale_url`·`general_sale_datetime` 포함)을 null 처리:
  ko-straykids-worldtour-seoul-20260725, ko-pentaport-rock-festival-20260731, ko-itzy-all-in-midzy-seoul-20260808,
  ko-nflying-into-rem-daegu-20260808, ko-kimjongkook-theoriginals-seoul-encore-20260815, ko-nflying-into-rem-busan-20260815,
  ko-thornapple-my-century-seoul-20260815, ko-jackwhite-live-seoul-20260817, ko-live-icon9-onewe-dragonpony-20260817,
  ko-sekou-live-in-seoul-20260818, ko-stevelacy-oh-yeah-asia-tour-seoul-20260819, ko-bigbang-worldtour-goyang-20260821
- description 시제 교정(A-4) — 끝난 공연인데 "연다/열린다/발매한다/기대를 모은다/예상된다" 등 미래·기대 표현이 남은 항목을 과거형으로. 새 사실은 덧붙이지 않고 시제만 변경. 위 12건 다수 + 다음 8건에 적용:
  ko-redvelvet-velvet-summer-20260803, ko-leeseungchul-thevoice-seongnam-20260808, ko-wayv-vision-wings-20260810,
  ko-jeongeunji-summer-i-20260811, ko-bigbang-20th-hangang-20260819, ko-bigbang-biiig-20260819,
  ko-mimi-first-solo-single-20260820, ko-enhypen-the-sin-bliss-20260821
- 오탐 1건: ko-redvelvet-a-day-in-red-and-velvet-20260731 — "예정됐던"(과거)이라 손대지 않음
- ko-wayv-vision-wings-20260810: 본문 중 9월 12일 공연(미래) 언급은 그대로 둠

**A-3 예외(placeholder 날짜) 처리 — 2건 (웹으로 확정일 확인 후 approx 해제)**
- ko-jennie-new-ep-20260831: 8월 말 임시값 → 2026-08-28 13:00 확정('Fallen Angel' EP, 스포츠경향 다건). name·description 갱신, approx=false
- ko-namyoojung-remake-album-20260831: 8월 말 임시값 → 2026-08-22 확정(리메이크 3부작 완성일, '초대' 발표). description 과거형 보강, approx=false

**트랙 B (임박 점검) — 8건 확인** (공연일 가까운 순, last_updated 오래된 순)
- 취소·연기 없음. 8건 모두 공식 공지대로 정상 진행 확인:
  ko-inaminute-midnight-20260909(발매 정상), ko-allhours-unbound-20260910(발매 정상),
  ko-johnpark-break-seoul-20260911(9/11~13 정상), ko-backnumber-grateful-yesterdays-seoul-20260912(9/12~13 정상),
  ko-jeongeunji-summer-i-concert-20260912(9/12~13 정상), ko-wayv-born-this-way-seoul-20260912(9/12~13 정상),
  ko-riize-ch-riize-on-air-20260912(9/12~13 정상), ko-leejunho-autumn-note-seoul-20260912(9/12 정상)
- 링크 확인: back number(yes24 Perf/58079)·RIIZE(interpark goods/26010045) 예매 URL은 web_fetch provenance 제한으로 직접 열지 못했으나, 두 공연 모두 검색으로 진행 확정 → 죽은 링크로 단정하지 않고 유지(§B-3 재확인 원칙). 다음 회차에 재확인 필요.

**남은 것**: 트랙 A 대기 약 20건(상한 초과분, 조건 자기서술적이라 다음 회차 재포착) — 예: ko-hyeonyeokgawang-family-festival-seoul-20260822 등
**리서처 참고(추가 안 함)**:
- ko-pentaport-rock-festival-20260731: festival 카테고리인데 `festival_days`가 null. 실제 개최는 7/31~8/2 3일. 데이별 라인업 보강은 리서처 몫
- ko-leejunho-autumn-note-seoul-20260912: `platforms` 비어 있음(광운대 동해문화예술관으로 보이나 미확정) — B-4 보강 후보
