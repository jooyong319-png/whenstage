import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/PageShell';
import { LOCALES, type Locale } from '@/lib/i18nLabels';
import { localeAlternates } from '@/lib/seo';

interface Props { params: Promise<{ lang: string }>; }
function isLocale(v: string): v is Locale { return (LOCALES as string[]).includes(v); }

export async function generateStaticParams() {
  return LOCALES.map(lang => ({ lang }));
}

const META: Record<Locale, Metadata> = {
  ko: {
    title: '개인정보처리방침',
    description: 'WhenStage(whenstage.com) 개인정보처리방침 — 수집 항목, 쿠키 및 맞춤 광고, 제3자 처리 위탁에 대한 안내.',
    alternates: localeAlternates('/privacy', 'ko'),
  },
  en: {
    title: 'Privacy Policy',
    description: 'WhenStage (whenstage.com) privacy policy — data we collect, cookies and personalized ads, and third-party processing.',
    alternates: localeAlternates('/privacy', 'en'),
  },
  ja: {
    title: 'プライバシーポリシー',
    description: 'WhenStage(whenstage.com)のプライバシーポリシー — 収集項目、クッキーおよびパーソナライズ広告、第三者への処理委託について。',
    alternates: localeAlternates('/privacy', 'ja'),
  },
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.lang)) return {};
  return META[params.lang];
}

function KoBody() {
  return (
    <>
      <h1>개인정보처리방침</h1>
      <p>WhenStage(whenstage.com, 이하 &ldquo;서비스&rdquo;)는 이용자의 개인정보를 소중히 다루며 관련 법령을 준수합니다. 본 방침은 서비스가 수집하는 정보와 이용 방식을 설명합니다.</p>

      <h2>1. 수집하는 정보</h2>
      <p>서비스는 회원가입·로그인 없이 이용할 수 있으며, 이름·이메일·전화번호 등 개인 식별정보는 수집하지 않습니다. 다음 정보가 수집·저장될 수 있습니다.</p>
      <ul>
        <li><strong>일정/뉴스 댓글 작성 시</strong>: 닉네임, 댓글 내용.</li>
        <li><strong>조회수</strong>: 페이지 방문 기록(집계 목적으로만 사용되며 개인을 식별하지 않습니다).</li>
        <li><strong>브라우저 로컬 스토리지</strong>: 위시리스트, 테마 설정, 최근 사용 닉네임, 중복 조회·좋아요 방지 값. 이 데이터는 이용자의 브라우저에만 저장되며 서버로 전송되지 않습니다.</li>
      </ul>

      <h2 id="ads">2. 광고와 방문 통계에 쓰이는 쿠키</h2>
      <p>광고 게재에 <strong>Google AdSense</strong>를, 방문 통계 분석에 Google Analytics를 사용합니다. 페이지를 열면 브라우저가 방문한 페이지 주소, IP 주소, 기기·브라우저 정보와 쿠키 식별자를 Google에 전송할 수 있습니다.</p>
      <p>Google과 제3자 광고 사업자는 쿠키 및 유사 기술을 이용해 광고를 제공하고, 성과를 측정하며, 부정 클릭을 방지합니다. 이용자의 설정과 동의 여부에 따라 Google과 광고 파트너는 이 사이트와 다른 사이트의 방문 기록을 바탕으로 맞춤 광고를 표시할 수 있습니다.</p>
      <ul>
        <li><a href="https://adssettings.google.com/">Google 광고 설정</a>에서 맞춤 광고를 끌 수 있습니다. 맞춤 광고를 꺼도 일반 광고는 표시될 수 있습니다.</li>
        <li><a href="https://optout.aboutads.info/">AdChoices</a>에서 참여 광고 사업자의 맞춤 광고를 거부할 수 있습니다. 브라우저 설정에서 쿠키를 차단하거나 삭제할 수도 있습니다.</li>
        <li>데이터 처리 방식은 <a href="https://policies.google.com/technologies/partner-sites?hl=ko">Google의 파트너 사이트 데이터 이용 안내</a>를 참고하세요.</li>
      </ul>

      <h2>3. 이용 목적</h2>
      <ul>
        <li>댓글, 조회수 등 서비스 기능의 제공 및 운영</li>
        <li>광고 게재 및 서비스 개선</li>
      </ul>

      <h2>4. 외부 서비스와 국외 처리</h2>
      <p>서비스는 운영을 위해 다음 외부 사업자를 이용하고 있습니다.</p>
      <ul>
        <li>Supabase — 댓글·조회수 데이터 저장</li>
        <li>Vercel — 웹사이트 호스팅</li>
        <li>Google LLC — 광고 게재·성과 측정 및 방문 통계 분석(제2항)</li>
      </ul>
      <p>Google은 제2항의 정보를 미국 등 해외 서버에서 처리할 수 있습니다. 정보별 보관 기간과 처리 장소는 <a href="https://policies.google.com/privacy?hl=ko">Google 개인정보처리방침</a>에서 확인할 수 있습니다. 서비스는 이용자 정보를 판매하지 않습니다. 데이터는 전송 구간에서 HTTPS로 암호화됩니다.</p>

      <h2>5. 보유 및 파기</h2>
      <p>댓글은 운영 방침에 따라 삭제 시까지 보관됩니다.</p>

      <h2>6. 이용자 권리 및 데이터 삭제 요청</h2>
      <p>WhenStage(whenstage.com) 이용자는 다음과 같은 방법으로 데이터 삭제를 요청할 수 있습니다.</p>
      <ul>
        <li><strong>이메일을 통한 삭제 요청</strong>: 작성한 댓글의 삭제를 원하시면 해당 페이지 링크와 함께 이메일로 요청해 주세요. 확인 후 신속히 삭제해 드립니다.</li>
        <li><strong>삭제되는 데이터</strong>: 댓글 내용.</li>
        <li><strong>보관될 수 있는 데이터</strong>: 개인을 식별할 수 없는 집계 형태의 조회수 통계는 서비스 운영을 위해 익명으로 보관될 수 있습니다.</li>
        <li><strong>로컬 데이터</strong>: 위시리스트, 테마 등 브라우저 저장 데이터는 브라우저 설정에서 직접 삭제할 수 있습니다.</li>
      </ul>

      <h2>7. 문의</h2>
      <p>개인정보 및 데이터 삭제 관련 문의: <a href="mailto:devju546@gmail.com">devju546@gmail.com</a></p>

      <p className="legal-updated">최종 수정일 2026년 12월 16일</p>
    </>
  );
}

function EnBody() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>WhenStage (whenstage.com, the &ldquo;Service&rdquo;) values your privacy and complies with applicable law. This policy explains what information the Service collects and how it&rsquo;s used.</p>

      <h2>1. Information we collect</h2>
      <p>The Service can be used without signing up or logging in, and we don&rsquo;t collect personal identifiers like name, email, or phone number. The following may be collected and stored:</p>
      <ul>
        <li><strong>When posting a comment on an event or news article</strong>: nickname and comment content.</li>
        <li><strong>View counts</strong>: page visit records (for aggregate purposes only; not personally identifying).</li>
        <li><strong>Browser local storage</strong>: wishlist, theme setting, last-used nickname, and duplicate-view/like prevention values. These stay in your browser and are never sent to our servers.</li>
      </ul>

      <h2 id="ads">2. Advertising and analytics cookies</h2>
      <p>We use <strong>Google AdSense</strong> to display ads and Google Analytics to measure site usage. When you open a page, your browser may send Google the page URL, your IP address, device and browser information, and cookie identifiers.</p>
      <p>Google and third-party advertising providers use cookies and similar technologies to deliver ads, measure their performance and prevent invalid clicks. Depending on your settings and consent choices, Google and its partners may personalize ads based on your previous visits to this and other websites.</p>
      <ul>
        <li>You can turn off personalized ads in <a href="https://adssettings.google.com/">Google Ads Settings</a>. You may still see non-personalized ads.</li>
        <li>Use <a href="https://optout.aboutads.info/">AdChoices</a> to opt out of personalized ads from participating providers. You can also block or delete cookies in your browser settings.</li>
        <li>Learn <a href="https://policies.google.com/technologies/partner-sites?hl=en">how Google uses data from partner sites</a>.</li>
      </ul>

      <h2>3. Purpose of use</h2>
      <ul>
        <li>Providing and operating service features such as comments and view counts</li>
        <li>Ad delivery and service improvement</li>
      </ul>

      <h2>4. External services and international processing</h2>
      <p>The Service relies on the following external providers to operate:</p>
      <ul>
        <li>Supabase — stores comments and view-count data</li>
        <li>Vercel — website hosting</li>
        <li>Google LLC — advertising, measurement and site analytics (Section 2)</li>
      </ul>
      <p>Google may process the data in Section 2 on servers outside your country, including in the United States. See the <a href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a> for retention and processing locations. We do not sell your information. Data is encrypted in transit via HTTPS.</p>

      <h2>5. Retention and disposal</h2>
      <p>Comments are retained until deleted per our operating policy.</p>

      <h2>6. Your rights and data deletion requests</h2>
      <p>WhenStage (whenstage.com) users may request data deletion as follows:</p>
      <ul>
        <li><strong>Request deletion by email</strong>: to delete a comment you posted, email us with a link to the relevant page. We&rsquo;ll verify and delete it promptly.</li>
        <li><strong>Data that gets deleted</strong>: comment content.</li>
        <li><strong>Data that may be retained</strong>: aggregate, non-identifying view-count statistics may be retained anonymously for service operation.</li>
        <li><strong>Local data</strong>: wishlist, theme, and other browser-stored data can be cleared directly from your browser settings.</li>
      </ul>

      <h2>7. Contact</h2>
      <p>For privacy or data-deletion inquiries: <a href="mailto:devju546@gmail.com">devju546@gmail.com</a></p>

      <p className="legal-updated">Last updated December 16, 2026</p>
    </>
  );
}

function JaBody() {
  return (
    <>
      <h1>プライバシーポリシー</h1>
      <p>WhenStage(whenstage.com、以下「本サービス」)は利用者の個人情報を大切に扱い、関連法令を遵守します。本ポリシーは、本サービスがどのような情報をどのように収集・利用するかを説明するものです。</p>

      <h2>1. 収集する情報</h2>
      <p>本サービスは会員登録・ログインなしでご利用いただけ、氏名・メールアドレス・電話番号等の個人識別情報は収集しません。以下の情報が収集・保存される場合があります。</p>
      <ul>
        <li><strong>スケジュール/ニュースへのコメント投稿時</strong>: ニックネーム、コメント内容。</li>
        <li><strong>閲覧数の集計</strong>: ページ訪問記録(集計目的のみで、個人を特定しません)。</li>
        <li><strong>ブラウザのローカルストレージ</strong>: ウィッシュリスト、テーマ設定、直近入力したニックネーム、重複閲覧・いいね防止用の値。これらは利用者のブラウザにのみ保存され、サーバーへは送信されません。</li>
      </ul>

      <h2 id="ads">2. 広告配信とアクセス解析に使用する Cookie</h2>
      <p>広告配信に<strong>Google AdSense</strong>を、アクセス解析に Google Analytics を使用しています。ページを開くと、閲覧ページの URL、IP アドレス、端末やブラウザの情報、Cookie 識別子がブラウザから Google に送信される場合があります。</p>
      <p>Google および第三者の広告配信事業者は、Cookie などを利用して広告の配信、効果測定、不正クリックの防止を行います。設定や同意の状況に応じて、Google とそのパートナーは、当サイトや他のサイトへの過去のアクセスに基づいてパーソナライズ広告を表示する場合があります。</p>
      <ul>
        <li><a href="https://adssettings.google.com/">Google 広告設定</a>で広告のパーソナライズを無効にできます。無効にしても広告は表示される場合があります。</li>
        <li><a href="https://optout.aboutads.info/">AdChoices</a> では参加事業者のパーソナライズ広告を拒否できます。ブラウザの設定で Cookie をブロックまたは削除することもできます。</li>
        <li>詳しくは、<a href="https://policies.google.com/technologies/partner-sites?hl=ja">パートナーサイトでの Google によるデータの利用について</a>をご覧ください。</li>
      </ul>

      <h2>3. 利用目的</h2>
      <ul>
        <li>コメント・閲覧数等のサービス機能の提供・運営</li>
        <li>広告配信およびサービス改善</li>
      </ul>

      <h2>4. 外部サービスと国外での処理</h2>
      <p>本サービスは運営のため以下の外部サービスを利用しています。</p>
      <ul>
        <li>Supabase — コメント・閲覧数データの保存</li>
        <li>Vercel — ウェブサイトホスティング</li>
        <li>Google LLC — 広告配信、効果測定、アクセス解析（第2項）</li>
      </ul>
      <p>Google は第2項の情報を米国など国外のサーバーで処理する場合があります。保管期間や処理場所については、<a href="https://policies.google.com/privacy?hl=ja">Google のプライバシーポリシー</a>をご覧ください。当サービスは利用者の情報を販売しません。データは送信区間でHTTPSにより暗号化されます。</p>

      <h2>5. 保有および破棄</h2>
      <p>コメントは運営ポリシーに従い、削除されるまで保管されます。</p>

      <h2>6. 利用者の権利およびデータ削除依頼</h2>
      <p>WhenStage(whenstage.com)の利用者は、以下の方法でデータ削除を依頼できます。</p>
      <ul>
        <li><strong>メールによる削除依頼</strong>: ご自身が投稿したコメントの削除をご希望の場合、該当ページのリンクを添えて下記の連絡先までメールでご依頼ください。本人確認のうえ速やかに削除いたします。</li>
        <li><strong>削除されるデータ</strong>: コメント内容。</li>
        <li><strong>保管されるデータ</strong>: 個人を特定できない集計形式の閲覧数統計は、サービス運営のため匿名の形で保管される場合があります。</li>
        <li><strong>ローカルデータ</strong>: ウィッシュリスト・テーマ等のブラウザ保存情報は、ブラウザの設定から直接削除できます。</li>
      </ul>

      <h2>7. お問い合わせ先</h2>
      <p>個人情報およびデータ削除に関するお問い合わせ: <a href="mailto:devju546@gmail.com">devju546@gmail.com</a></p>

      <p className="legal-updated">最終更新日 2026年12月16日</p>
    </>
  );
}

export default async function Page(props: Props) {
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  return (
    <PageShell lang={params.lang}>
      <article className="legal">
        {params.lang === 'ko' ? <KoBody /> : params.lang === 'en' ? <EnBody /> : <JaBody />}
      </article>
    </PageShell>
  );
}
