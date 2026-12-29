import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { MY_NEWSROOM_COPY } from '../data/myanmarData';
import { Language, NEWSROOM_DATA } from '../data/siteData';
import { estimateReadingMinutes } from '../utils/interactive';

interface NewsroomPageProps {
  language: Language;
}

type ArticleFilter = 'all' | 'careers' | 'wordpress';

export function NewsroomPage({ language }: NewsroomPageProps) {
  const isMy = language === 'my';
  const { article1, article2 } = NEWSROOM_DATA;
  const [filter, setFilter] = useState<ArticleFilter>('all');

  const mm = MY_NEWSROOM_COPY;
  const enRead1 = estimateReadingMinutes([
    article1.lead,
    ...article1.introParagraphs,
    ...article1.subsections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ...article1.closingParagraphs,
  ]);
  const enRead2 = estimateReadingMinutes([
    ...article2.paragraphsBeforeList,
    ...article2.paragraphsAfterList,
  ]);

  const tabs: Array<{ key: ArticleFilter; label: string }> = isMy
    ? [
        { key: 'all', label: 'အားလုံး' },
        { key: 'careers', label: 'နည်းပညာအလုပ်အကိုင်' },
        { key: 'wordpress', label: 'WordPress' },
      ]
    : [
        { key: 'all', label: 'All Articles' },
        { key: 'careers', label: 'Tech Careers' },
        { key: 'wordpress', label: 'WordPress' },
      ];

  const showArticle1 = filter === 'all' || filter === 'careers';
  const showArticle2 = filter === 'all' || filter === 'wordpress';

  return (
    <div className={`w-full bg-white pt-[60px] pb-16 ${isMy ? 'font-myanmar' : ''}`}>
      {/* Page Title & Article Filter */}
      <section className="w-full py-12 sm:py-16 flex flex-col items-center justify-center px-4 gap-6">
        <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#332d75] text-center leading-tight">
          {isMy ? mm.pageTitle : NEWSROOM_DATA.pageTitle}
        </h1>

        <div
          role="tablist"
          aria-label="Filter newsroom articles"
          className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-xl bg-[#f3f2fa] border border-[#332d75]/10"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 text-[13.5px] font-medium rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#332d75] text-white shadow-sm'
                    : 'text-[#332d75]/80 hover:text-[#332d75] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <div key={filter} className="max-w-[1000px] mx-auto px-4 space-y-8 animate-lang-swap">
        {/* Article 1 */}
        {showArticle1 && (
          <Reveal>
            <article className="rounded-2xl border border-[#332d75]/10 bg-white shadow-[0_6px_24px_rgba(51,45,117,0.04)] p-6 sm:p-10 space-y-5 text-[15.5px] leading-[27px] text-[#332d75]/92">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#332d75]/65">
                <span>{isMy ? mm.article1.author : article1.author}</span>
                <span aria-hidden="true">·</span>
                <span>{isMy ? mm.article1.date : article1.date}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {isMy ? 'ဖတ်ရှုချိန် ~၃ မိနစ်' : `${enRead1} min read`}
                </span>
              </div>

              {isMy ? (
                <>
                  <p className="font-bold text-[17px] sm:text-[19px] leading-[1.6] text-[#332d75]">
                    {mm.article1.lead}
                  </p>
                  {mm.article1.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </>
              ) : (
                <>
                  <p className="font-bold text-[17px] sm:text-[19px] leading-[1.5] text-[#332d75]">
                    {article1.lead}
                  </p>
                  {article1.introParagraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {article1.subsections.map((sub) => (
                    <div key={sub.heading} className="pt-2 space-y-3">
                      <h3 className="text-[18.5px] font-semibold text-[#332d75]">{sub.heading}</h3>
                      {sub.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  ))}
                  <div className="pt-2 space-y-3">
                    <h3 className="text-[18.5px] font-semibold text-[#332d75]">
                      {article1.otherRolesHeading}
                    </h3>
                    <p>{article1.otherRolesIntro}</p>
                    <ul className="list-[square] pl-8 space-y-2.5">
                      {article1.otherRolesList.map((role) => (
                        <li key={role.bold}>
                          <span className="font-bold text-[#332d75]">{role.bold}</span> {role.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {article1.closingParagraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </>
              )}
            </article>
          </Reveal>
        )}

        {/* Article 2: What is WordPress? */}
        {showArticle2 && (
          <Reveal>
            <article className="rounded-2xl border border-[#332d75]/10 bg-white shadow-[0_6px_24px_rgba(51,45,117,0.04)] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <img
                  src={article2.image}
                  alt={isMy ? mm.article2.heading : article2.heading}
                  className="w-full max-w-[420px] h-auto object-contain rounded-xl transition-transform duration-300 hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="md:col-span-7 space-y-4 text-[15.5px] leading-[27px] text-[#332d75]/92">
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#332d75]/65">
                  <span>{isMy ? mm.article2.author : article2.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isMy ? mm.article2.date : article2.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {isMy ? 'ဖတ်ရှုချိန် ~၂ မိနစ်' : `${enRead2} min read`}
                  </span>
                </div>

                <h3 className="text-[20px] font-bold text-[#332d75]">
                  {isMy ? mm.article2.heading : article2.heading}
                </h3>

                {isMy ? (
                  mm.article2.paragraphs.map((p) => <p key={p}>{p}</p>)
                ) : (
                  <>
                    {article2.paragraphsBeforeList.map((p) => (
                      <p key={p}>
                        {p.includes('Content Management System') ? (
                          <>
                            WordPress is a CMS, which stands for{' '}
                            <strong className="font-bold">Content Management System</strong>. A CMS
                            is a system that allows you to easily create websites like blogs or news
                            websites.
                          </>
                        ) : p.includes('open-source software') ? (
                          <>
                            WordPress is an{' '}
                            <strong className="font-bold">open-source software</strong>, meaning
                            anyone can modify and use its framework. In contrast, non-open-source
                            CMS platforms like Wix and Weebly don’t allow users to customize their
                            framework freely; you can only use the features they provide within
                            their restrictions.
                          </>
                        ) : (
                          p
                        )}
                      </p>
                    ))}

                    <ul className="list-[square] pl-8 space-y-2.5">
                      {article2.listItems.map((item) => (
                        <li key={item.bold}>
                          {item.prefix}
                          <strong className="font-bold">{item.bold}</strong>
                          {item.suffix}
                        </li>
                      ))}
                    </ul>

                    {article2.paragraphsAfterList.map((p) => (
                      <p key={p}>
                        {p.includes('43% of all websites worldwide') ? (
                          <>
                            The versatility of WordPress lies in its ease of use and adaptability.
                            It can be used for almost any type of website, whether you have coding
                            skills or not. For those with coding knowledge, WordPress can even be
                            utilized as an MVC framework, allowing further customization. As a
                            result,{' '}
                            <strong className="font-bold">43% of all websites worldwide</strong> are
                            now powered by WordPress.
                          </>
                        ) : (
                          p
                        )}
                      </p>
                    ))}
                  </>
                )}
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </div>
  );
}
