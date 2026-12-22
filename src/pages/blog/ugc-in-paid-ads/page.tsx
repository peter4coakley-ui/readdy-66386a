import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'UGC can carry a paid campaign, but the license, edit and platform rules decide how far. What brands should clear and test before boosting creator video.';

const LICENSE_TERMS = [
  {
    term: 'Channels',
    detail:
      'Name the platforms, not just "social." A license that says "digital" can mean a feed post, a paid in-feed placement, a website hero, an email, or all four. Each one is a different use and each one is worth pricing separately.',
  },
  {
    term: 'Duration',
    detail:
      'A three-month flight and a perpetual license are not close in value. Write the start date and the end date rather than a vague window, because "until the campaign ends" means something different to every brand.',
  },
  {
    term: 'Territory',
    detail:
      'Where the ad will actually run. A US-only placement and a global one carry different implications for the creator, and the wording should match the media plan the brand has in hand.',
  },
  {
    term: 'Whitelisting and creator-account boosting',
    detail:
      'Whether the brand runs the ad through the creator\'s handle or through its own ad account. Running from the creator\'s account borrows their credibility and requires their permission inside the platform itself, not just in a contract.',
  },
  {
    term: 'Exclusivity',
    detail:
      'Whether the creator is blocked from working with a competitor, in what category, and for how long. Exclusivity is the term most likely to be requested casually and the one that costs the creator the most.',
  },
  {
    term: 'Edits and derivative cuts',
    detail:
      'Who is allowed to re-cut the footage, and how far. Trimmed to fifteen seconds is a different ask from recut with new voiceover, and a brand that wants the freedom should say so before the shoot rather than after.',
  },
];

const AD_CHANGES = [
  {
    title: 'The first frame has to survive sound-off',
    detail:
      'In-feed video is often scrolled with no audio. The opening frame needs on-screen text or a visual that carries the idea on its own. A creator edit built for organic sound-on viewing usually opens with a spoken line, which is invisible in a muted feed.',
  },
  {
    title: 'Captions move out of the safe zones',
    detail:
      'Platform ad units place their own interface elements — calls to action, profile labels, progress bars — over the video. Text the creator placed cleanly for organic gets covered. This is a placement check, not a creative preference, and it has to be done against the specific ad format being bought.',
  },
  {
    title: 'Pacing reads differently when it interrupts',
    detail:
      'Organic video is entered voluntarily; paid video interrupts something else. The same cut can feel charming in a feed and slow in an ad slot. The fix is usually tighter, not louder — trim a beat rather than adding urgency.',
  },
  {
    title: 'The call to action changes shape',
    detail:
      'A creator edit often ends with "link in bio." In a paid placement the platform supplies the action, and a spoken bio reference points at something that is not there. The ending needs to match what the ad unit actually offers.',
  },
];

const TEST_ORDER = [
  {
    step: 'First, the hook',
    detail:
      'Two or three opening seconds against each other, with everything after them identical. If people are leaving early, nothing further down the video matters yet.',
  },
  {
    step: 'Then the format',
    detail:
      'A demo against an unboxing, or a narrated routine against a talking-to-camera review. Same offer, same length, same call to action so the format is the only thing moving.',
  },
  {
    step: 'Then the length',
    detail:
      'Once you know the hook and the format hold, trim. A shorter cut of a proven video usually teaches you more than a new concept at the same length.',
  },
  {
    step: 'Then the call to action',
    detail:
      'Change the ask last, because it changes behaviour in a way that can mask everything else. If the ask moves, the rest of the test has to move with it.',
  },
];

const CHECKLIST = [
  'Paid-media usage is agreed in writing before the shoot, with channels, duration, territory and whether edits are allowed.',
  'Whitelisting or creator-account boosting is confirmed — and the creator has accepted the permission request inside the ad platform.',
  'Exclusivity, if any, is named by category and length rather than left as "no competitors."',
  'The brand-paid partnership or disclosure label is applied in whichever way the current platform ad policy requires.',
  'Every claim in the video is one the brand has approved and can substantiate.',
  'The cut has been reviewed sound-off, on a phone, in the actual ad placement — not on a desktop monitor.',
  'On-screen text and captions clear the platform\'s interface elements in that placement.',
  'The ending matches the action the ad unit offers, with no references to a bio link that does not exist.',
  'Raw footage and project files are accounted for, and it is clear who holds them and who can request them.',
  'One variable is set to change in the next round, and the creator knows what it is.',
];

const FAQS = [
  {
    q: 'Can a brand run my organic UGC as a paid ad if the original brief did not mention ads?',
    a: 'Not without a separate agreement. An organic post and paid media are different uses, and the second one is worth more because it runs on the brand\'s budget for as long as the flight lasts. If a video performs well and the brand wants to boost it, that is a new conversation and a new license — ideally a short one, handled before the content goes into an ad account.',
  },
  {
    q: 'What is whitelisting, and does it mean the brand posts from my account?',
    a: 'Whitelisting lets a brand run ads that appear to come from the creator\'s handle, using the creator\'s identity and audience trust. Nothing is published on the creator\'s profile without their consent — the permission is granted inside the platform by the creator, and it can be limited to a campaign window. It is one of the reasons paid rights cost more: the creator is lending their name, not just the file.',
  },
  {
    q: 'Do I have to hand over the raw footage?',
    a: 'Only if that was agreed and priced. Raw footage is a separate deliverable from the edited video, and it is what lets a brand build new cuts later without coming back to the creator. Some brands need it for a media team; many do not. Either answer is fine as long as it is written down before filming starts.',
  },
  {
    q: 'If a video performs well, can we expand the usage afterwards?',
    a: 'You can ask, and creators often say yes — but expect the price to reflect that the content is already proven. Expansion after the fact is always more expensive than clearing the wider license up front, because the creator is now negotiating without the option of walking away. It is also slower: a media plan waiting on a renegotiation is a media plan losing days.',
  },
];

export default function UgcInPaidAds() {
  useSeo({
    title: 'Using UGC in Paid Ads: Licensing, Edits and What to Test',
    description: META_DESCRIPTION,
    canonicalUrl: 'https://clairegracemedia.com/blog/ugc-in-paid-ads',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Using UGC in Paid Ads: Licensing, Edits and What to Test',
      description: META_DESCRIPTION,
      datePublished: '2026-11-18',
      dateModified: '2026-11-18',
      author: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      mainEntityOfPage: 'https://clairegracemedia.com/blog/ugc-in-paid-ads',
      url: 'https://clairegracemedia.com/blog/ugc-in-paid-ads',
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
              <span className="section-label">Blog &middot; Strategy</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                Using UGC in Paid Ads: Licensing, Edits and What to Test
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Grace Media</span>
                <span className="text-foreground-300">&middot;</span>
                <span>November 18, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                Organic UGC can become paid creative, but only as far as the usage license allows.
                So clear paid-media rights before the shoot — which channels, how long, which
                territory, whether the ad runs from the creator&apos;s handle, and whether anyone
                other than the creator may re-cut it — then adapt the creator&apos;s edit for
                sound-off viewing, ad-unit safe zones and the format being bought, rather than
                rewriting the script. Brands that do it in that order get a video that still sounds
                like a person. Brands that license afterwards get a negotiation, a delay and usually
                a higher bill.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Organic Rights and Paid Rights Are Not the Same Deal
                </h2>
                <p className="mb-4">
                  An organic license says: you may post this on your account. A paid license says:
                  you may use this to sell, on your budget, for a defined period, in a defined
                  place. The second one borrows the creator&apos;s credibility and puts it behind a
                  spend, which is why it is priced separately and why the terms are longer.
                </p>
                <p className="mb-4">
                  The distinction gets blurred when a brand plans to &ldquo;just boost&rdquo; a
                  post. Boosting is paid media. If the original agreement only covered organic
                  posting, boosting is outside it — and the moment the video performs well is the
                  worst possible moment to discover that, because the creator now knows the content
                  works and the brand has already built a media plan around it.
                </p>
                <p>
                  When I quote a campaign, usage is the line item that moves the number most, and it
                  is the one brands most often treat as a formality. The{' '}
                  <Link
                    to="/blog/ugc-usage-rights-and-contracts"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to UGC usage rights
                  </Link>{' '}
                  covers the creator side of that conversation; this post is the brand side of it.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What a Paid-Media License Should Actually Say
                </h2>
                <p className="mb-4">
                  Six terms decide the price and the boundaries. If any of them is missing, the
                  agreement is not finished — it is just short.
                </p>
                <div className="space-y-4">
                  {LICENSE_TERMS.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.term}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  None of this needs to be adversarial. A short written summary attached to the
                  invoice, agreed before filming, does the job for most campaigns. What matters is
                  that both sides are describing the same use in the same words.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Whitelisting: Running the Ad From the Creator&apos;s Handle
                </h2>
                <p className="mb-4">
                  There are broadly two ways creator content ends up in a paid campaign. Either the
                  brand uploads the file into its own ad account and runs it as brand creative, or
                  the brand runs it through the creator&apos;s account, so the ad carries the
                  creator&apos;s handle and profile picture. The second is usually called
                  whitelisting or a partnership ad, depending on the platform.
                </p>
                <p className="mb-4">
                  The difference is not cosmetic. Brand-uploaded creative looks like an ad from a
                  brand. Whitelisted creative looks like a post from a person the viewer may already
                  follow, which is the entire reason it is worth doing — and the reason it needs the
                  creator&apos;s explicit permission rather than a signature on a PDF. On most
                  platforms the creator has to accept a permission request inside the ad tooling
                  itself, and that permission can usually be limited to a window rather than granted
                  indefinitely.
                </p>
                <p>
                  Two practical notes. First, agree who is responsible for the permission request
                  and when, because a media plan that launches before the creator has clicked accept
                  simply does not launch. Second, make sure the account it runs from is the one the
                  creator actually uses — a request sent to an old handle sits unanswered while
                  everyone assumes it was approved.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What Changes When a Vertical Organic Video Becomes an Ad
                </h2>
                <p className="mb-4">
                  A good organic video is not automatically a good ad, and the gap is almost never
                  about quality. It is about the conditions of viewing.
                </p>
                <div className="space-y-4">
                  {AD_CHANGES.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  The safe-zone point deserves its own sentence, because it is the one that most
                  often gets missed until review. Every ad placement draws its own interface over
                  the video, and those elements sit in different places depending on the format and
                  the platform. Check the real placement before you approve the cut, and treat the
                  current ad specifications as something to confirm rather than something you
                  remember correctly.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Re-Editing Without Flattening the Creator&apos;s Voice
                </h2>
                <p className="mb-4">
                  There is a real temptation, once a video is in an ad account, to rebuild it: new
                  music, a brand-voiced intro, a logo sting, a rewritten ending. Each of those edits
                  removes a little of the thing that made the video work in the first place, which
                  was that it did not look like it came from a brand.
                </p>
                <p className="mb-4">
                  The edits that help are structural. Tighten the opening. Remove a pause that only
                  existed because the organic version had room for it. Add on-screen text so the
                  first two seconds read muted. Bring the call to action forward by a second. None of
                  those change whose voice it is.
                </p>
                <p>
                  The edits that hurt are the ones that replace the creator. A voiceover recorded by
                  someone else, a scripted line inserted between takes, a music bed that buries the
                  natural audio. If the ad requires those, that is worth knowing before the shoot —
                  at which point it may be a different brief, or a different creator, rather than a
                  fix applied in post.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What to Test First, in Order
                </h2>
                <p className="mb-4">
                  Creator content is unusually cheap to iterate, which is the best argument for using
                  it in paid at all. The discipline is to test one layer at a time so each result
                  answers a question you can brief with.
                </p>
                <div className="space-y-4">
                  {TEST_ORDER.map((item, index) => (
                    <div
                      key={item.step}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2 flex items-start gap-2">
                        <span className="w-6 h-6 mt-0.5 flex-shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </span>
                        {item.step}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  The reason to keep the rest constant is that a measurement only becomes a brief if
                  you know which change caused it. The{' '}
                  <Link
                    to="/blog/measure-ugc-performance"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to measuring UGC performance
                  </Link>{' '}
                  goes through the metric side of this, including how to build a baseline from your
                  own account instead of someone else&apos;s benchmark.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Claims, Disclosure and Platform Rules
                </h2>
                <p className="mb-4">
                  Paid changes the disclosure picture. A partnership label that is optional in an
                  organic post is not optional when the brand is paying to amplify it, and the
                  platform&apos;s ad policies layer additional requirements on top of whatever the
                  creator already does.
                </p>
                <p className="mb-4">
                  Treat all of that as current and confirmable rather than fixed. Ad policies change,
                  and the requirements differ by platform, by placement and by the category of
                  product. Before launch, check the specific platform&apos;s current ad and
                  partnership rules for the format you are buying, rather than relying on what was
                  true for a previous campaign.
                </p>
                <p>
                  The claims side is simpler and stricter. An organic video can afford to be loose
                  about language; an ad cannot, because the brand is now the publisher. Every
                  statement in the cut should be something the brand has approved and can
                  substantiate. If a creator said something in the organic version that the brand
                  cannot support in a paid placement, the fix is to cut the line — not to hope nobody
                  asks.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Who Owns the Footage and the Edits
                </h2>
                <p className="mb-4">
                  A usage license is not a transfer of ownership. In a typical UGC arrangement the
                  creator keeps the copyright and grants the brand a license to use the content
                  within stated limits. That distinction matters most in three situations: when the
                  brand wants new cuts later, when the license expires and the ad is still live, and
                  when the creator wants to show the work in their own portfolio.
                </p>
                <p className="mb-4">
                  Two clauses prevent almost all of the friction. One: state whether raw footage and
                  project files are included, and if so, at what point they are handed over. Two:
                  state explicitly that the creator may keep and display the finished video in their
                  portfolio, unless the brand has a genuine reason to say no.
                </p>
                <p>
                  What you should not do is assume. A brand that assumes it owns the footage will
                  eventually ask for a re-cut after the license lapses, and a creator who assumed
                  otherwise will say no. Both are avoidable with one line agreed at the start.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  A Pre-Launch Checklist
                </h2>
                <p className="mb-4">
                  Run this before the ad goes live, not after the first week of spend.
                </p>
                <ul className="space-y-3 pl-1">
                  {CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Why This Works Better With One Point of Contact
                </h2>
                <p className="mb-4">
                  Everything above is coordination: license terms, permission requests, edit
                  approvals, placement checks. Every party between the brand and the person who shot
                  the video adds a place for that coordination to break.
                </p>
                <p>
                  I&apos;m a Maryland-based fashion, lifestyle and wellness content creator, working
                  primarily on
                  TikTok alongside Instagram Reels, with over a year of short-form experience
                  across lifestyle, wellness, clean-ingredient food, beauty and skincare, fitness and
                  fashion. I shoot and edit every deliverable myself, with no agency or middleman, and
                  I&apos;ve made content for Clean Simple Eats, SkinnyPop Popcorn, Garnier SkinActive
                  and L&apos;Or&eacute;al Paris. Practically, that means a re-cut for a paid
                  placement is a message rather than a production request — and the person who made
                  the video is the person answering the question about it.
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
                More brand questions are answered on the{' '}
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
                Planning a paid campaign and want the usage terms clear before anything is filmed?
                Email{' '}
                <a
                  href="mailto:clairegrace.ugc@gmail.com"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  clairegrace.ugc@gmail.com
                </a>{' '}
                and I usually reply within 24 to 48 hours, or browse the{' '}
                <Link
                  to="/#services"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  services
                </Link>{' '}
                to see what a campaign typically includes.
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