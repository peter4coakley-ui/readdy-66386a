import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'UGC usage rights explained: what brands pay for, what a contract should cover, and how to protect yourself as a creator. From Maryland content creator Claire Coakley.';

const TERMS = [
  {
    term: 'How long the brand can run it',
    detail:
      'A term of three, six, or twelve months is the normal starting point. Ask what happens on the day it expires — do they stop using it, delete it from their ad library, or expect to renew? A perpetual term is a different, much bigger purchase.',
  },
  {
    term: 'Where they can run it',
    detail:
      'Organic on the brand handle is not the same as paid social, and paid social is not the same as a website hero, a retail screen, or an email blast. Each new surface is a new placement to price.',
  },
  {
    term: 'Organic vs. paid and whitelisting',
    detail:
      'Organic means the brand posts it on their own channels. Paid means they put media spend behind it. Whitelisting (sometimes called paid partnership or creator ads) means it runs from your handle or as your likeness, which is a separate permission from simply buying the footage.',
  },
  {
    term: 'Exclusivity',
    detail:
      'This is the clause that quietly costs creators the most. Exclusivity in skincare for six months might mean you cannot take a competing brand deal for half a year — that lost income belongs in the quote.',
  },
  {
    term: 'Raw footage and edits',
    detail:
      'Does the brand get the finished video only, or the raw clips too? Raw footage lets their team cut new versions without you, which is valuable, and should be priced as such rather than bundled in by default.',
  },
  {
    term: 'Territory',
    detail:
      'Brands often want US-only usage. Worldwide is broader, and should be quoted as broader. If the brand sells in multiple markets, ask which ones actually matter.',
  },
];

const CONTRACT_ITEMS = [
  'The deliverables, exactly — how many videos, what length, what aspect ratio, what format.',
  'The usage license: duration, platforms, paid vs. organic, territory, and whether whitelisting is included.',
  'Whether raw footage is included, and if so, what the brand is and is not allowed to do with it.',
  'Any exclusivity — the category, the length, and the price attached to it.',
  'Revision rounds, and what counts as a revision versus a new concept.',
  'Payment terms: amount, deposit if any, and the date payment is due.',
  'Who owns the final files after the license period ends.',
  'A line confirming that usage beyond the agreed scope requires a new agreement and additional payment.',
];

const FAQS = [
  {
    q: 'Can a brand use my video forever?',
    a: 'Only if you agreed to it. "In perpetuity" or "unlimited usage" is a term you can say no to, cap, or charge more for. If a brief asks for forever, treat it as a separate, larger license rather than an assumed default.',
  },
  {
    q: 'Should I charge more for whitelisting?',
    a: 'Yes — whitelisting lets a brand run ads through your handle or your likeness, which is a different permission than using the footage on their own account. It also usually requires you to accept a partnership request on your platform and keep it live, so it carries an ongoing obligation on your side.',
  },
  {
    q: 'Do I still own my content after I deliver it?',
    a: 'That depends entirely on what you signed. A usage license means you keep ownership and grant the brand permission to use it within stated limits. A full buyout or work-for-hire clause transfers ownership. Creators almost always want the license, not the transfer.',
  },
  {
    q: 'What do I do if a brand uses the content beyond what we agreed?',
    a: 'Document it first — screenshots with dates, and where it ran. Then send a calm, factual message referencing the agreed scope and asking for either the expanded license to be paid for or the usage to stop. Escalate from there if needed. This is exactly why stating the scope in writing before you start matters so much.',
  },
];

export default function UgcUsageRightsAndContracts() {
  useSeo({
    title: 'UGC Usage Rights & Contracts: What Creators Need to Know',
    description: META_DESCRIPTION,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'UGC Usage Rights & Contracts: What Creators Need to Know',
      description: META_DESCRIPTION,
      datePublished: '2026-10-21',
      dateModified: '2026-10-21',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      url: 'https://clairegracemedia.com/blog/ugc-usage-rights-and-contracts',
    },
  });

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="pt-28 pb-20 md:pt-32 md:pb-24">
        <article className="container">
          <div className="max-w-3xl mx-auto">
            <header className="mb-12">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors duration-200 mb-6"
              >
                <i className="ri-arrow-left-line" />
                Back to Blog
              </Link>
              <span className="section-label">Blog &middot; Creator Business</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                UGC Usage Rights &amp; Contracts: What Creators Need to Know
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>October 21, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                Usage rights are the part of a UGC deal that says how long a brand may run your video,
                where they may run it, and whether they can put money behind it. You keep ownership of
                the content; they get a license to use it, within limits you both agree to. That
                license is what actually changes the price — not the video length, not the editing
                time. A single organic post a brand shares once and a paid ad they run for months are
                not the same product, even when the footage is identical.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Why Usage Is the Real Price Driver
                </h2>
                <p className="mb-4">
                  When a brand quotes a rate, they are usually pricing three things: the creative work,
                  the time it takes, and the value of using it. Most new creators only quote the first
                  two. That is why the same video can feel like a fair deal to one creator and a
                  terrible one to another — the scope was never the same.
                </p>
                <p className="mb-4">
                  A useful way to think about it: you are not selling a video, you are selling a
                  window. An organic post on the brand&apos;s account for three months is a small
                  window. A paid campaign running your face across TikTok and Instagram for a year, in
                  several markets, with your handle attached, is a very large one. The work behind
                  both is often identical. The value is not.
                </p>
                <p>
                  This is where beauty and wellness work gets specific. In{' '}
                  <Link
                    to="/beauty-skincare-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    skincare content
                  </Link>
                  , a brand may want to run the same before-and-after clip in paid social for a full
                  year because skincare routines sell slowly. In{' '}
                  <Link
                    to="/wellness-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    wellness content
                  </Link>
                  , they may want a routine video tied to a seasonal launch, which is a much shorter
                  window. Same effort from you, very different license — and it should be quoted
                  differently.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Ownership vs. Licensing: The Distinction That Matters Most
                </h2>
                <p className="mb-4">
                  These two things get blended together in casual conversation, and that blending
                  costs creators work.
                </p>
                <p className="mb-4">
                  <strong className="text-foreground-950">Ownership</strong> is who the content belongs
                  to. Unless you sign something that transfers it, that is you. <strong className="text-foreground-950">Licensing</strong>{' '}
                  is the permission you grant for someone else to use it, under conditions. A license
                  can end. Ownership does not.
                </p>
                <p className="mb-4">
                  So when a brand asks to &quot;buy the content,&quot; the real question is: buy it, or
                  license it? A buyout — sometimes written as work-for-hire — means they own the files
                  and you may lose the ability to use the video in your own portfolio. A license means
                  you keep it and they use it within agreed limits. Most creators want the license.
                  Most brands default to whatever language their template already contains, which is
                  why you read it.
                </p>
                <p>
                  In practice, this is why the portfolio on my{' '}
                  <Link
                    to="/"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    home page
                  </Link>{' '}
                  can exist at all: the brands I work with license the content, they do not take
                  ownership of it away from me.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Terms to Nail Down Before You Start
                </h2>
                <p className="mb-4">
                  Six things cover almost every scope question that comes up later. If a brief is
                  silent on one of them, that is the one that will cause the argument.
                </p>
                <div className="space-y-4">
                  {TERMS.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold mb-2 text-foreground-950">
                        {item.term}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  When a Brand Asks for &quot;Unlimited Usage in Perpetuity&quot;
                </h2>
                <p className="mb-4">
                  It sounds like a scary phrase, but it is usually just template language a brand
                  copied without thinking about it. Treat it as a negotiation, not an insult.
                </p>
                <p className="mb-4">
                  Three responses work well. First, ask what they actually need it for — &quot;how long
                  do these campaigns typically run, and on which platforms?&quot; Most of the time the
                  honest answer is something like one year on Meta and TikTok, which is a normal
                  license you can quote. Second, offer a defined term instead: twelve months, paid
                  social and organic, US and Canada, with renewal at an agreed rate. That gives them
                  almost everything they wanted and gives you a renegotiation point. Third, if they
                  genuinely need perpetual, worldwide, all-media rights, price it as the outsized
                  purchase it is — and be ready to walk away if the number does not reflect that.
                </p>
                <p>
                  The one thing not to do is accept broad language because the job is exciting. The
                  excitement fades; the clause does not.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What a Simple UGC Agreement Should Cover
                </h2>
                <p className="mb-4">
                  You do not need a law firm on retainer for a single video. You do need something in
                  writing that both sides have actually read. A short, plain-language agreement that
                  covers the following is far better than a vague email thread and a promise.
                </p>
                <ul className="space-y-3 pl-1">
                  {CONTRACT_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  A note on where this stops: this is practical guidance from a working creator, not
                  legal advice. Contract terms should be reviewed by a qualified professional for your
                  specific situation, especially once real money, exclusivity, or a multi-month
                  campaign is involved.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Say the Scope in the Pitch, Not After the Work
                </h2>
                <p className="mb-4">
                  The most useful habit I can pass on is this: put usage in your first email. Not as a
                  legal paragraph — as one clear line that frames what the quoted number includes.
                </p>
                <p className="mb-4">
                  Something like: <em>&quot;My rate covers one vertical video plus organic usage on
                  your own channels for three months. Paid social and whitelisting are quoted
                  separately, and I&apos;m happy to include those if you tell me the campaign
                  length.&quot;</em> That single sentence does three jobs. It sets expectations before
                  anyone is attached to a number. It makes the upgrade path obvious, so a brand that
                  wants more knows to ask. And it quietly signals that you have done this before.
                </p>
                <p className="mb-4">
                  The alternative — delivering the work, then discovering the brand intends to run it
                  in paid forever — puts you in the worst possible position. You have already done the
                  labour, and now you are negotiating from behind. The scope conversation is far
                  cheaper before the shoot than after.
                </p>
                <p>
                  If you want a starting point for the outreach itself, my post on{' '}
                  <Link
                    to="/blog/how-to-pitch-brands-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how to pitch brands as a UGC creator
                  </Link>{' '}
                  walks through the template I use, and{' '}
                  <Link
                    to="/blog/how-much-to-charge-for-ugc"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    how much to charge for UGC
                  </Link>{' '}
                  covers how to build the number that sits next to those terms.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Keep Your Own Record
                </h2>
                <p>
                  One small operational habit: keep a simple folder of every agreement, brief, and
                  signed scope, alongside the final files. When a license expires, you want to know
                  exactly which brand is still running which video, and when. Most creators only
                  discover a scope problem because they happened to scroll past an ad — a five-minute
                  record-keeping habit saves you that surprise, and makes the renewal conversation a
                  friendly check-in instead of a confrontation.
                </p>
              </section>
            </div>

            <section className="mt-16">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-foreground-950">
                FAQ
              </h2>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                  >
                    <h3 className="font-display text-lg font-bold mb-2 text-foreground-950">
                      {faq.q}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground-600">{faq.a}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-foreground-500">
                More creator and brand questions are answered on the{' '}
                <Link
                  to="/faq"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  FAQ page
                </Link>
                , and you can browse every guide on the{' '}
                <Link
                  to="/blog"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  blog
                </Link>
                .
              </p>
            </section>

            <div className="mt-16 text-center">
              <p className="text-foreground-600 mb-4">
                Need short-form content you can actually license and run? I&apos;m based in Maryland
                and work with beauty, skincare, and wellness brands on TikTok and Instagram — and I
                quote usage clearly upfront.
              </p>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500 text-background-50 font-medium hover:bg-primary-600 transition-colors duration-200 whitespace-nowrap"
              >
                Work with me
                <i className="ri-arrow-right-line" />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}