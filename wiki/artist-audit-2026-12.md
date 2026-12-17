# 아티스트 소개 검수 · 2026-12-17

기준 커밋 `78ef7c3`에서 수정해 2026-12-17 `db90d47`로 운영 배포했다. [[artist-activity]]에 전체 검증 결과를 기록했다. [[architecture]] 및 통합 위키의 콘텐츠 검수 절차와 함께 본다.

## 범위와 결과

|언어|등록 소개|수정|일정 기반 키|소개 연결|미연결 소개|소개 없는 키|
|---|---:|---:|---:|---:|---:|---:|
|한국어|265|23|271|259|6|12|
|영어|369|13|451|268|101|183|
|일본어|257|9|241|234|23|7|
|합계|891|45|963|761|130|202|

건수는 언어별 레코드 기준이다. 45건에는 기준을 명시한 편집과 씨엔블루 연결 복구도 포함한다. 아티스트 고유 인원이나 오류 개수가 아니다. 공연 1,187건의 developer를 현재 artistKeysOf로 분리했다. 일정 키는 색인 URL 수와 다르다.

Node 24에서 `node scripts/audit-artist-profiles.mjs` 실행. 소개·선택 필드 형식, 언어 문자, 본문 완전 중복, 괄호, 별칭을 통한 연도 차이와 일정 연결을 확인한다. errors만 종료 코드에 반영한다. 별칭 누락과 동명이인이 있어 후보를 자동 병합하지 않는다. 별도 JSON 중복 키 검사도 통과했다.

전체 891건에 구조 검사를 적용했다. 추가로 위키백과 동명 문서 요약 545건을 연도 차이 후보 탐색에만 썼다. 아래 출처는 항목별 교정 근거이며 전체 문장·사진의 진위나 권리를 보증하지 않는다.

## 교정 근거

|대상|수정 및 확인 근거|
|---|---|
|키키|근거 없는 오디션 연계를 삭제했다. 2월 선공개와 2025-03-24 첫 EP를 구분했다. [스타쉽](https://www.starship-ent.com/musician/kiiikiii)|
|아르테미스|2023년 표기를 정규 1집 2024-05-31로 변경했다. [앨범 정보](https://www.melon.com/album/detail.htm?albumId=11502132)|
|앤팀 KO·EN|2022-12-07 [데뷔 EP](https://www.andteam-official.jp/news/ejgxoz)와 [YX LABELS](https://www.andteam-official.jp/about)를 반영했다.|
|정한 X 조슈아 KO·EN|첫 미니앨범 2025 → 2026-10-19. 타이틀과 수록곡도 대조했다. [플레디스](https://pledis.co.kr/ko/artist/detail/seventeen/discography/)|
|NCT 127|위도 → 경도, 가변 → 7인. [그룹 소개](https://www.melon.com/artist/detail.htm?artistId=991413) · [SM 발표 보도](https://www.yna.co.kr/view/AKR20260403106900005)|
|NCT WISH KO 두 표기·EN|한일 동시 데뷔 2024-02-21과 [일본어 음원 발매](https://music.apple.com/us/song/1781172137)를 구분했다. [NCT 공식](https://nct-jp.net/profile/)|
|씨엔블루|한글 일정 키에 기존 KO 소개를 연결했다. 국내 데뷔 기준을 명시했다. [FNC](https://www.fncent.com/CNBLUE/b/introduce/1301)|
|넬·노브레인·터치드|[넬](https://www.melon.com/artist/detail.htm?artistId=101094) 3인, [노브레인](https://www.melon.com/artist/detail.htm?artistId=100829) 2인, [터치드](https://www.mpmgmusic.com/touched) 4인 및 [첫 싱글](https://www.melon.com/artist/detail.htm?artistId=2905108)|
|인피니트·다비치 KO/EN|[인피니트 컴퍼니](https://www.melon.com/artist/detail.htm?artistId=476181) · [씨에이엠위더스](https://www.melon.com/artist/timeline.htm?artistId=236815) · [영문명](https://news.sbs.co.kr/news/endPage.do?news_id=N1008361995)|
|리갈릴리·펜트하우스·원리퍼블릭|[리갈릴리](https://www.office-augusta.com/regallily/profile/) 2인, 인디 데뷔 근거 미확정으로 카드 날짜 비움. [펜트하우스](https://penthouse-tokyo.com/biography/) 6인 및 [활동 시작](https://www.jvcmusic.co.jp/-/Profile/A027039.html), [원리퍼블릭](https://www.universalmusic.ca/2026/01/23/onerepublic-announce-first-ever-vinyl-release-of-debut-album-dreaming-out-loud-on-march-20-2026/) 6인|
|이승철·황민현 KO/EN·태민 EN|[부활 1986·솔로 1989](https://www.yna.co.kr/view/AKR20260929171900005) · [황민현 솔로 미니 1집 2023](https://www.pledis.co.kr/zh/artist/detail/singer_hwangminhyun/discography/) · [태민 솔로 2014](https://music.apple.com/us/album/the-1st-mini-album-ace-ep/910085715)|
|에이엔·WOODZ·려욱|[에이엔](https://www.starship-ent.com/board/newrelease/921) 상대 시점 제거 · [WOODZ 명의 Pool 2018](https://music.apple.com/us/album/pool-feat-sumin-single/1384371584) · [려욱 솔로 2016-01-28](https://music.apple.com/us/song/1078218517)|
|기무라 타쿠야 KO·JA, さだまさし|[솔로 앨범 2020](https://www.jvcmusic.co.jp/-/Discography/A026606/VICL-65288.html) · [グレープ 데뷔 1973](https://www.jvcmusic.co.jp/-/Profile/A004477.html)|
|BABYMONSTER·HIGHLIGHT JA|[YG 공식 데뷔 2024-04-01](https://www.ygfamily.com/ko/news/report/5811) · [HIGHLIGHT 명의 첫 EP](https://www.aroundusent.com/artist/album/1/17)|
|3개 언어 공통|[Steve Lacy 솔로 EP](https://music.apple.com/us/album/steve-lacys-demo-ep/1207820151) · [Bad Habit](https://music.apple.com/us/song/1631909584) · [5SOS 첫 정규](https://music.apple.com/us/album/5-seconds-of-summer/1440817080) · [The Weeknd 첫 믹스테이프](https://music.apple.com/us/album/house-of-balloons-original/1558941834)|
|Bon Jovi EN·JA, Stereolab·Megadeth EN|결성과 음반 발표 구분. [Bon Jovi](https://shop.bonjovi.com/products/bon-jovi-lp) · [Super 45](https://music.apple.com/us/album/super-45-ep/1419824534) · [Megadeth](https://www.megadeth.com/pages/timeline)|

## 잔여 항목과 검증

- 남은 연도 차이 3쌍은 태민의 그룹과 솔로, Stereolab·Megadeth의 결성과 음반이다. 각 카드에 기준이 있다.
- 미연결 영어 소개 101건 중 96건은 쉼표를 포함한다. 합동 공연 소개를 개별 인물에게 복사하지 않는다. 소개가 없는 202개 키는 예정 공연과 이용량을 기준으로 선별한다.
- 조용필과 위대한탄생의 표기 두 가지는 같은 본문이다. 소연아이들) 및 올아워즈OURS)는 중첩 괄호가 남은 기존 키다. 주소·찜·알림 이전 대책과 함께 처리한다.
- 수정한 45개 로컬 상세 URL 모두 HTTP 200이고 본문과 값이 있는 카드가 데이터와 일치했다. 타입 검사 및 공연 데이터 검사 통과, 린트 오류 0건과 경고 24건. Windows 전체 빌드는 기존 /ja/artist/ME:I 파일명에서 정적 생성이 중단됐다. 이후 Vercel 전체 빌드와 운영 확인을 완료했다.
