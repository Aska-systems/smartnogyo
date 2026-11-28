import type { Metadata } from 'next'
import GaplogTermsOfService from '@/components/terms/GaplogTermsOfService'

const ENACTED = '制定日：2026年12月1日'
// 附則の適用開始日。アプリで同意画面を出し始める日と合わせる
const EFFECTIVE_DATE = '2026年12月1日'
const SUPPORT_ORG = '相馬村農業協同組合'
const SUPPORT_TEL = '0172-84-3215'
const COURTS = '青森地方裁判所弘前支部または弘前簡易裁判所'
const PRIVACY_POLICY_HREF = '/privacy-policy/gaplog/soumamura'

const TITLE = `利用規約｜GAPLOG（${SUPPORT_ORG}）`
const DESCRIPTION = `アプリ「GAPLOG」（${SUPPORT_ORG}）の利用規約です。`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://aska-intelligence.com/smartnogyo/terms/gaplog/soumamura',
    type: 'article',
    locale: 'ja_JP',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function Page() {
  return (
    <GaplogTermsOfService
      enacted={ENACTED}
      effectiveDate={EFFECTIVE_DATE}
      supportOrg={SUPPORT_ORG}
      supportTel={SUPPORT_TEL}
      courts={COURTS}
      privacyPolicyHref={PRIVACY_POLICY_HREF}
    />
  )
}
