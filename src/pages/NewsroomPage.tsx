import { MY_NEWSROOM_COPY } from '../data/myanmarData';
import { Language, NEWSROOM_DATA } from '../data/siteData';

interface NewsroomPageProps {
  language: Language;
}

export function NewsroomPage({ language }: NewsroomPageProps) {
  const isMy = language === 'my';
  const { article1, article2 } = NEWSROOM_DATA;

  if (isMy) {
    const mm = MY_NEWSROOM_COPY;
    return (
      <div className="w-full bg-white pt-[56px] font-myanmar">
        {/* Page Title */}
        <section className="w-full h-[183px] flex items-center justify-center px-4">
          <h1 className="text-[36px] sm:text-[45.33px] font-medium text-[#332d75] text-center leading-tight">
            {mm.pageTitle}
          </h1>
        </section>

        {/* Divider */}
        <div className="max-w-[1154px] mx-auto px-4">
          <hr className="border-t border-[#d9d9d9]" />
        </div>

        {/* Myanmar Article 1 */}
        <section className="w-full py-8 px-4">
          <article className="max-w-[1154px] mx-auto space-y-5 text-[15px] sm:text-[16px] leading-[28px] text-[#332d75]">
            <p className="font-bold text-[16px] sm:text-[18px] leading-[1.6]">
              {mm.article1.lead}
            </p>
            {mm.article1.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-4 space-y-3 italic text-[14px]">
              <p>{mm.article1.author}</p>
              <p>{mm.article1.date}</p>
            </div>
          </article>
        </section>

        {/* Divider */}
        <div className="max-w-[1154px] mx-auto px-4">
          <hr className="border-t border-[#d9d9d9]" />
        </div>

        {/* Myanmar Article 2 */}
        <section className="w-full py-10 px-4">
          <article className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 flex justify-center md:justify-start">
              <img
                src={article2.image}
                alt={mm.article2.heading}
                className="w-[464px] max-w-full h-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:col-span-7 space-y-4 text-[15px] sm:text-[16px] leading-[28px] text-[#332d75]">
              <h3 className="text-[18.67px] font-bold text-[#332d75] mb-4">
                {mm.article2.heading}
              </h3>
              {mm.article2.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="pt-2 space-y-3 italic text-[14px]">
                <p>{mm.article2.author}</p>
                <p>{mm.article2.date}</p>
              </div>
            </div>
          </article>
        </section>

        {/* Bottom Divider */}
        <div className="max-w-[1154px] mx-auto px-4">
          <hr className="border-t border-[#d9d9d9]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white pt-[56px]">
      {/* Page Title */}
      <section className="w-full h-[183px] flex items-center justify-center px-4">
        <h1 className="text-[36px] sm:text-[45.33px] font-medium text-[#332d75] text-center leading-tight">
          {NEWSROOM_DATA.pageTitle}
        </h1>
      </section>

      {/* Divider */}
      <div className="max-w-[1154px] mx-auto px-4">
        <hr className="border-t border-[#d9d9d9]" />
      </div>

      {/* Article 1 */}
      <section className="w-full py-8 px-4">
        <article className="max-w-[1154px] mx-auto space-y-5 text-[15px] sm:text-[16px] leading-[24px] text-[#332d75]">
          <p className="font-bold text-[16px] sm:text-[18px] leading-[1.5]">
            {article1.lead}
          </p>
          {article1.introParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          {article1.subsections.map((sub) => (
            <div key={sub.heading} className="pt-2 space-y-3">
              <h3 className="text-[18.67px] font-medium text-[#332d75]">{sub.heading}</h3>
              {sub.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}

          <div className="pt-2 space-y-3">
            <h3 className="text-[18.67px] font-medium text-[#332d75]">
              {article1.otherRolesHeading}
            </h3>
            <p>{article1.otherRolesIntro}</p>
            <ul className="list-[square] pl-8 space-y-2.5">
              {article1.otherRolesList.map((role) => (
                <li key={role.bold}>
                  <span className="font-bold">{role.bold}</span> {role.text}
                </li>
              ))}
            </ul>
          </div>

          {article1.closingParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <div className="pt-4 space-y-3 italic text-[14px]">
            <p>{article1.author}</p>
            <p>{article1.date}</p>
          </div>
        </article>
      </section>

      {/* Divider */}
      <div className="max-w-[1154px] mx-auto px-4">
        <hr className="border-t border-[#d9d9d9]" />
      </div>

      {/* Article 2: What is WordPress? */}
      <section className="w-full py-10 px-4">
        <article className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <img
              src={article2.image}
              alt={article2.heading}
              className="w-[464px] max-w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-7 space-y-4 text-[15px] sm:text-[16px] leading-[24px] text-[#332d75]">
            <h3 className="text-[18.67px] font-bold text-[#332d75] mb-4">
              {article2.heading}
            </h3>

            {article2.paragraphsBeforeList.map((p) => (
              <p key={p}>
                {p.includes('Content Management System') ? (
                  <>
                    WordPress is a CMS, which stands for{' '}
                    <strong className="font-bold">Content Management System</strong>. A CMS is a
                    system that allows you to easily create websites like blogs or news websites.
                  </>
                ) : p.includes('open-source software') ? (
                  <>
                    WordPress is an <strong className="font-bold">open-source software</strong>,
                    meaning anyone can modify and use its framework. In contrast, non-open-source CMS
                    platforms like Wix and Weebly don’t allow users to customize their framework
                    freely; you can only use the features they provide within their restrictions.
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
                    The versatility of WordPress lies in its ease of use and adaptability. It can be
                    used for almost any type of website, whether you have coding skills or not. For
                    those with coding knowledge, WordPress can even be utilized as an MVC framework,
                    allowing further customization. As a result,{' '}
                    <strong className="font-bold">43% of all websites worldwide</strong> are now
                    powered by WordPress.
                  </>
                ) : (
                  p
                )}
              </p>
            ))}

            <div className="pt-2 space-y-3 italic text-[14px]">
              <p>{article2.author}</p>
              <p>{article2.date}</p>
            </div>
          </div>
        </article>
      </section>

      {/* Bottom Divider */}
      <div className="max-w-[1154px] mx-auto px-4">
        <hr className="border-t border-[#d9d9d9]" />
      </div>
    </div>
  );
}
