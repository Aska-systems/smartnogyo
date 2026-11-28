import type { ReactNode } from 'react'
import Link from 'next/link'

type Props = {
  enacted: string
  effectiveDate: string
  supportOrg: string
  supportTel: string
  courts: string
  privacyPolicyHref: string
}

type Clause = string | { text: string; sub: string[] }

function Article({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-slate-800 border-l-4 border-green-600 pl-3">
        第{n}条（{title}）
      </h2>
      <div className="mt-4 space-y-3 text-slate-700 leading-relaxed">{children}</div>
    </section>
  )
}

// 項（1. 2. …）と号（(1) (2) …）を表示する
function Clauses({ items, marker = 'number' }: { items: Clause[]; marker?: 'number' | 'paren' }) {
  return (
    <ol className="space-y-2">
      {items.map((item, i) => {
        const label = marker === 'number' ? `${i + 1}.` : `(${i + 1})`
        const text = typeof item === 'string' ? item : item.text
        return (
          <li key={text} className="flex gap-2">
            <span className="shrink-0 tabular-nums">{label}</span>
            <div className="flex-1">
              {text}
              {typeof item !== 'string' && (
                <div className="mt-2">
                  <Clauses items={item.sub} marker="paren" />
                </div>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default function GaplogTermsOfService({
  enacted,
  effectiveDate,
  supportOrg,
  supportTel,
  courts,
  privacyPolicyHref,
}: Props) {
  const year = new Date().getFullYear()
  const privacyPolicyLink = (
    <Link href={privacyPolicyHref} className="text-green-600 hover:underline">
      プライバシーポリシー
    </Link>
  )

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 py-12">
          <p className="text-4xl sm:text-5xl font-bold tracking-wide text-green-600">GAPLOG</p>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">利用規約</h1>
          <p className="mt-2 text-sm text-slate-500">{enacted}</p>

          <div className="mt-8 text-slate-700 leading-relaxed">
            <p>
              この利用規約（以下「本規約」といいます）は、{supportOrg}（以下「当組合」といいます）が提供する営農記録アプリ「GAPLOG」（以下「本サービス」といいます）の利用条件を定めるものです。本サービスの開発・管理は、当組合から委託を受けた合同会社Aska Intelligence（以下「当社」といいます）が行います。
            </p>
          </div>

          <Article n={1} title="適用">
            <Clauses
              items={[
                '本規約は、本サービスの利用に関する当組合と利用者との間の一切の関係に適用します。',
                '当組合が本サービス上で示す利用上の注意やお知らせは、本規約の一部を構成します。',
                '利用者は、本規約のほか、本サービス上で同意する誓約書の内容を守るものとします。',
              ]}
            />
          </Article>

          <Article n={2} title="定義">
            <p>本規約で使う用語の意味は、次のとおりとします。</p>
            <Clauses
              marker="paren"
              items={[
                '「利用者」：当組合からアカウントの発行を受けて本サービスを利用する人をいいます。',
                '「アカウント」：本サービスを利用するためのIDとパスワードをいいます。',
                '「記録」：利用者または当組合が本サービスに入力した営農記録その他の情報をいいます。',
              ]}
            />
          </Article>

          <Article n={3} title="利用の開始と同意">
            <Clauses
              items={[
                '本サービスのアカウントは、当組合が、当組合の組合員その他当組合が認めた人に発行します。',
                '当組合は、本規約を、利用者がいつでも確認できるよう本サービス上に掲示します。利用者が本サービスを利用したときは、本規約に同意したものとみなします。',
              ]}
            />
          </Article>

          <Article n={4} title="利用料金">
            <p>
              本サービスの利用料金は無料とします。ただし、本サービスを利用するための端末および通信にかかる費用は、利用者の負担とします。
            </p>
          </Article>

          <Article n={5} title="アカウントの管理">
            <Clauses
              items={[
                '利用者は、自分のアカウントを自分の責任で管理し、パスワードを他人に教えたり、アカウントを他人に使わせたりしてはなりません。',
                '利用者は、本サービスを使うスマートフォンに画面ロックをかけるなど、端末を適切に管理するものとします。',
                '利用者は、パスワードが他人に知られたおそれがあるとき、または本サービスを使うスマートフォンをなくしたときは、すぐに当組合に連絡するものとします。',
                '利用者のアカウントで行われた操作は、その利用者が行ったものとみなします。ただし、当組合または当社の責めに帰すべき事由による場合は、この限りではありません。',
              ]}
            />
          </Article>

          <Article n={6} title="記録の入力と閲覧">
            <Clauses
              items={[
                '利用者は、記録をできるだけ正確に入力するものとします。',
                '当組合は、GAPの取組みの確認や利用者からの依頼に応じて、利用者に代わって記録を入力し、または修正することがあります。この場合、本サービスに代理入力の履歴が残ります。',
                '当組合は、GAPの取組みの確認、営農の指導および農産物の信頼性の確保のため、利用者の記録を閲覧します。',
              ]}
            />
          </Article>

          <Article n={7} title="資材の申込">
            <p>
              本サービスを通じた資材（農薬・肥料・りんご袋など）の申込は、当組合への注文の申込となります。価格、引渡し、代金の支払いその他の条件は、当組合の定めるところによります。
            </p>
          </Article>

          <Article n={8} title="禁止事項">
            <p>利用者は、次のことをしてはなりません。</p>
            <Clauses
              marker="paren"
              items={[
                '他人のアカウントを使うこと、または自分のアカウントを他人に使わせること',
                '本サービスやそのサーバーに不正にアクセスし、または不正なアクセスを試みること',
                '本サービスの不具合を故意に利用すること、または本サービスの運営を妨げること',
                '事実と異なる記録を故意に入力すること',
                '法令または公序良俗に反すること',
                '前各号のほか、これらに準じる行為',
              ]}
            />
          </Article>

          <Article n={9} title="本サービスの停止・変更・終了">
            <Clauses
              items={[
                {
                  text: '当組合は、次のいずれかに当たるときは、事前に知らせることなく、本サービスの全部または一部を停止することがあります。',
                  sub: [
                    '本サービスの点検や更新を行うとき',
                    '本サービスに障害が起きたとき',
                    '不正アクセスその他、利用者の情報の安全が損なわれるおそれがあり、被害の拡大を防ぐ必要があるとき',
                    '天災、停電、通信回線の障害など、当組合の管理の及ばない事情があるとき',
                    'その他、やむを得ない事情があるとき',
                  ],
                },
                '当組合は、前項により本サービスを停止したときは、できるだけ速やかに、本サービス上のお知らせなどにより利用者に知らせます。',
                '当組合は、利用者に事前に知らせたうえで、本サービスの内容を変更し、または本サービスの提供を終了することがあります。提供を終了するときは、利用者が記録の控えをとれるよう、相当の期間をおいて知らせます。',
              ]}
            />
          </Article>

          <Article n={10} title="事故が起きたときのお知らせ">
            <p>
              当組合は、個人情報の漏えいその他の事故が起きたとき、またはそのおそれがあるときは、{privacyPolicyLink}
              の定めに従い、本サービス上のお知らせ、プッシュ通知、当組合の窓口などにより利用者に知らせます。必要に応じて、電話や郵送でも知らせます。
            </p>
          </Article>

          <Article n={11} title="記録の控え">
            <p>
              当組合および当社は記録のバックアップを取っていますが、障害や事故により、記録の一部が失われて元に戻せない場合があります。利用者は、重要な記録について、PDF出力などにより自分でも控えをとっておくものとします。
            </p>
          </Article>

          <Article n={12} title="利用の停止とアカウントの削除">
            <Clauses
              items={[
                '当組合は、利用者が本規約に違反したとき、またはアカウントが不正に使われているおそれがあるときは、事前に知らせることなく、そのアカウントの利用を停止することがあります。',
                '利用者は、本サービスの「マイページ」→「アカウント削除を依頼する」から、アカウントの削除を依頼できます。当組合は、本人確認のうえ対応します。',
                '当組合は、利用者が組合員の資格を失ったときその他本サービスを利用する理由がなくなったときは、そのアカウントを削除することがあります。',
                'アカウントを削除した後の記録の扱いは、プライバシーポリシーの定めによります。',
              ]}
            />
          </Article>

          <Article n={13} title="個人情報の取扱い">
            <p>
              当組合および当社は、本サービスで取得する利用者の個人情報を、別に定める{privacyPolicyLink}
              に従って取り扱います。
            </p>
          </Article>

          <Article n={14} title="責任の範囲">
            <Clauses
              items={[
                '当組合は、当組合の責めに帰すべき事由により本サービスに関して利用者に損害が生じたときは、通常生じる直接の損害の範囲で賠償します。ただし、当組合に故意または重大な過失があるときは、この限りではありません。',
                {
                  text: '当組合は、次の損害については責任を負いません。ただし、当組合に故意または重大な過失があるときは、この限りではありません。',
                  sub: [
                    '第5条に反するアカウントや端末の管理の不備により生じた損害',
                    '第9条第1項による本サービスの停止により生じた損害',
                    '利用者の端末や通信回線の不具合により生じた損害',
                  ],
                },
                '本サービスはGAPに基づく記録の作成と管理を助けるものであり、農産物の安全性や、GAP等の認証の取得を保証するものではありません。',
              ]}
            />
          </Article>

          <Article n={15} title="権利の帰属">
            <Clauses
              items={[
                '本サービスに関する著作権その他の権利は、当社または正当な権利を持つ者に帰属します。',
                '当組合は、利用者が入力した記録を、本規約およびプライバシーポリシーに定める範囲で利用します。',
              ]}
            />
          </Article>

          <Article n={16} title="利用者への通知">
            <p>
              当組合から利用者への通知は、本サービス上のお知らせ、プッシュ通知その他当組合が適当と認める方法で行います。
            </p>
          </Article>

          <Article n={17} title="本規約の変更">
            <Clauses
              items={[
                {
                  text: '当組合は、次のいずれかに当たるときは、本規約を変更することがあります。',
                  sub: [
                    '変更が、利用者の一般の利益に適合するとき',
                    '変更が、本サービスの目的に反せず、変更の必要性、変更後の内容の相当性その他の事情に照らして合理的であるとき',
                  ],
                },
                '当組合は、本規約を変更するときは、変更の内容と効力が生じる日を、その日より前に本サービス上で知らせます。効力が生じる日以後に利用者が本サービスを利用したときは、変更後の本規約に同意したものとみなします。',
              ]}
            />
          </Article>

          <Article n={18} title="準拠法と管轄裁判所">
            <Clauses
              items={[
                '本規約は日本の法律に従って解釈します。',
                `本サービスに関して当組合と利用者との間で争いが生じたときは、訴額に応じて、${courts}を第一審の専属的合意管轄裁判所とします。`,
              ]}
            />
          </Article>

          <p className="mt-10 text-slate-700 leading-relaxed">附則　本規約は、{effectiveDate}から適用します。</p>

          <section className="mt-10">
            <h2 className="text-lg font-bold text-slate-800 border-l-4 border-green-600 pl-3">お問い合わせ窓口</h2>
            <div className="mt-4 rounded-lg border border-slate-200 bg-white p-5 text-slate-800">
              <p className="font-medium">{supportOrg}</p>
              <p className="mt-1">
                TEL：
                <a href={`tel:${supportTel.replace(/-/g, '')}`} className="text-green-600 hover:underline">
                  {supportTel}
                </a>
              </p>
            </div>
          </section>

          <p className="mt-12 text-right text-sm text-slate-500">{enacted}</p>
        </article>
      </main>

      <footer className="bg-slate-800 text-slate-400 py-6 text-center text-sm">
        &copy; {year} 合同会社Aska Intelligence. All rights reserved.
      </footer>
    </div>
  )
}
