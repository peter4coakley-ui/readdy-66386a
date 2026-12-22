import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'Seven skincare UGC formats that let viewers see texture, application and routine — plus what to put in the brief and the claims to avoid.';

const FORMATS = [
  {
    number: 'Format 1',
    title: 'The application demo',
    shoot:
      'Start with dry hands and dry skin, then show the actual amount that goes on — the dot on the fingertips is information, and viewers notice when it is skipped. Shoot the first pass on the cheek or forehead in a three-quarter angle, then cut to a tighter frame on the area that was just treated.',
    detail:
      'Show how it spreads and how long it takes to stop looking wet. That thirty seconds is the whole argument for a texture-led product, and it is the part most creators cut for time.',
    fails:
      'It fails when the product is only applied to the back of the hand. That proves the product exists; it does not prove anything about the face, which is what the viewer is buying for.',
  },
  {
    number: 'Format 2',
    title: 'The texture and consistency close-up',
    shoot:
      'A macro frame of the product leaving the container, then one swipe on skin, then the finish under the same light. Nothing moves but the product. This is the only format where a tripod matters more than a personality.',
    detail:
      'Shoot the finish twice if the product claims one — dewy, matte, satin — because a finish reads completely differently in direct light than in window light, and the same clip can look like two different products.',
    fails:
      'It fails when there is a beauty filter on. A smoothing filter removes exactly the texture the format exists to show, and skincare viewers spot it within a second.',
  },
  {
    number: 'Format 3',
    title: 'The GRWM routine integration',
    shoot:
      'The product appears as one step in an order — cleanse, treat, moisturise, protect — at the point in the routine where it actually belongs. Show the steps before and after it so the viewer sees the position, not just the product.',
    detail:
      'This is the format that answers the question brands rarely say out loud: where does this fit? A serum that appears third in a believable routine has explained its own use better than any caption.',
    fails:
      'It fails when the product is the only step in the routine, or when the order is rearranged to give it more screen time. Viewers who know the category notice immediately.',
  },
  {
    number: 'Format 4',
    title: 'The first-impression unboxing',
    shoot:
      'The box arriving, the reveal, the first touch, the first smell, the first application. Keep the reactions as they happen rather than reshooting for a better take.',
    detail:
      'The value here is packaging and expectation: how big the bottle is, how the pump feels, whether the size matches what the photos suggested. Those are the doubts that stop a purchase, and an unboxing answers them without arguing.',
    fails:
      'It fails when the reaction is performed. Scripted delight is instantly readable, and it undermines the honest tone the rest of the video depends on.',
  },
  {
    number: 'Format 5',
    title: 'The multi-day routine — and how to keep it honest',
    shoot:
      'Record the same set-up each day: same light, same angle, same length, with the day number on screen. Show the product being used every time, not just on day one. Then compile the days into one clip with a visible timeline.',
    detail:
      'A real multi-day video needs real days, which means the brief has to allow the time. If a brand wants a week of footage in a two-day turnaround, the honest answer is that it cannot exist — and a creator who says so is the one worth hiring. If the product was supplied for the campaign, that belongs in the disclosure.',
    fails:
      'It fails when days are faked with different lighting, or when a week is compressed into one afternoon and presented as a week. The changing light gives it away, and it is the kind of shortcut that damages a creator’s credibility permanently.',
  },
  {
    number: 'Format 6',
    title: 'The before-and-after, done honestly',
    shoot:
      'Same light, same angle, same time of day, same camera position, no filter, and a note of how much time passed. If nothing has changed yet, say that — an honest non-result is more useful to a brand than a manufactured one.',
    detail:
      'Skin changes for many reasons that have nothing to do with a product: sleep, weather, hydration, where someone is in their cycle. A trustworthy before-and-after names the timeframe and does not imply that the product is the only variable.',
    fails:
      'It fails when the before shot is shot in bad light and the after shot in good light. That is not a result, it is a lighting change, and it is the single fastest way to lose a skincare audience.',
  },
  {
    number: 'Format 7',
    title: 'The problem-solution video',
    shoot:
      'Open on the specific problem — winter dryness along the jaw, texture under makeup, a tight feeling after cleansing — then show the product as one part of the response rather than a cure. Show the routine around it.',
    detail:
      'The problem has to be small and recognisable, not clinical. “My foundation catches on this patch every February” is a problem a viewer can picture. A skin condition is not a hook; it is something to leave to a professional.',
    fails:
      'It fails when the format drifts into a health claim. The moment a video implies a product treats or fixes a condition, the content stops being skincare marketing and starts being a medical claim no creator should be making.',
  },
];

const BRIEF_ITEMS = [
  {
    title: 'What the brief should specify',
    points: [
      'The product name and how to pronounce it, plus the exact step it belongs in.',
      'The claims the brand has approved and can substantiate — worded as the brand wants them said.',
      'Any mandatory disclosure and where it needs to sit on screen.',
      'Format, aspect ratio, deliverable count and deadline.',
      'Whether a bare face is required, and whether the creator is comfortable with it — this should never be assumed.',
      'When the product ships and when it will arrive, because the whole schedule depends on it.',
    ],
  },
  {
    title: 'What the brief should leave open',
    points: [
      'The exact opening line and the wording of the call to action.',
      'The setting, the outfit, and the order the shots are filmed in.',
      'Which format each video uses, when the brand has ordered more than one.',
      'How the honest detail is phrased — a real observation cannot be scripted from an office.',
    ],
  },
];

const CLAIM_WARNINGS = [
  {
    title: 'No treatment or cure language',
    detail:
      'Words like treats, heals, cures or clears belong to regulated claims. A creator should never make them, and a brand should never ask for them. Approved cosmetic language and medical language are not interchangeable.',
  },
  {
    title: 'No numbers without substantiation',
    detail:
      'If a brand wants a percentage in the video — a reduction, an improvement, a satisfaction figure — it has to come with the study behind it. A creator cannot verify it, so the brand has to supply it and own it.',
  },
  {
    title: 'No dermatologist framing',
    detail:
      'Do not imply a professional endorsement, a clinical setting or a professional recommendation unless the brand genuinely has one and has approved the wording. A white coat in a thumbnail is a claim.',
  },
  {
    title: 'No permanent-change implication',
    detail:
      'A before-and-after shows a moment, not a guarantee. Avoid language suggesting the change lasts, or that results are typical, unless the brand can support it.',
  },
  {
    title: 'Follow the approved wording exactly',
    detail:
      'Where the brand has given specific language, use it verbatim. Where it has not, keep the description sensory and personal — how it felt, how it spread, how it sat — rather than making a claim on the brand’s behalf.',
  },
];

const PLATFORM_DIFFERENCES = [
  {
    platform: 'TikTok',
    detail:
      'Hook first and hook fast. The opening frame has to work without sound, the pacing is quicker, and the comment section is part of the format — a video that invites questions keeps going. Native captions and a talking-to-camera delivery read as normal here.',
    adapt:
      'Application demos and first impressions sit naturally on TikTok because the honesty is the entertainment.',
  },
  {
    platform: 'Instagram Reels',
    detail:
      'Slightly slower, more composed, and more save-driven. Viewers arrive already interested, so the explanation can breathe, and a clean frame with consistent light is rewarded more than raw energy.',
    adapt:
      'Texture close-ups and routine integrations tend to travel further here, because people save them as reference.',
  },
];

const FAQS = [
  {
    q: 'How long should a skincare UGC video be?',
    a: 'As long as the demonstration honestly needs. An application demo usually needs enough time to show the amount, the spread and the finish; a texture close-up can be very short because there is only one thing to look at. The mistake is cutting the demo to hit a length and leaving the talking intact — the talking is the replaceable part.',
  },
  {
    q: 'Does the creator need to show a bare face?',
    a: 'For skincare, usually yes — a foundation-free frame is often the entire point of the format. That said, it should be agreed in the brief, not assumed, and it is reasonable for a creator to have boundaries about close-ups, no-makeup shots or how much skin is shown. A brand that asks clearly up front gets a better video than one that springs it on the day.',
  },
  {
    q: 'What if the product needs weeks before anything changes?',
    a: 'Then the content should not pretend otherwise. Short formats can still work — the application demo, the texture close-up and the routine integration all sell without a results claim. For a longer timeline, the honest option is either a genuine multi-day or multi-week shoot with a real schedule, or a first-impression video that is clearly framed as a first impression.',
  },
  {
    q: 'Should the brand send the product before the shoot?',
    a: 'Yes, and with enough time to actually use it before filming. A creator opening a product for the first time on camera has nothing real to say about it, and the difference shows. The brief should state the ship date and the delivery date, and the filming date should follow the delivery, not the other way around.',
  },
];

export default function SkincareUgcVideoIdeas() {
  useSeo({
    title: 'Skincare UGC Video Ideas That Actually Show the Product',
    description: META_DESCRIPTION,
    canonicalUrl: 'https://clairegracemedia.com/blog/skincare-ugc-video-ideas',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Skincare UGC Video Ideas That Actually Show the Product',
      description: META_DESCRIPTION,
      datePublished: '2026-11-11',
      dateModified: '2026-11-11',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      mainEntityOfPage: 'https://clairegracemedia.com/blog/skincare-ugc-video-ideas',
      url: 'https://clairegracemedia.com/blog/skincare-ugc-video-ideas',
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
                Skincare UGC Video Ideas That Actually Show the Product
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>November 11, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                Skincare UGC works when the viewer can actually see the product: the amount that
                comes out, how it spreads, how it sits on skin, and where it belongs in a routine.
                Description does very little here and demonstration does almost all of it. The
                strongest starting formats are the application demo, the texture close-up, the GRWM
                routine integration, the first-impression unboxing, a real multi-day routine, an
                honest before-and-after, and the problem-solution video. Each one fails in a
                different way, and knowing where they fail is most of the craft.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Why Skincare Needs Demonstration More Than Description
                </h2>
                <p className="mb-4">
                  Skincare is a category built on claims, and claims are the least persuasive thing
                  on camera. “Lightweight, fast-absorbing, non-greasy” could describe almost any
                  bottle on a shelf. A viewer cannot check a claim, so it becomes background noise
                  within a few seconds of scrolling.
                </p>
                <p className="mb-4">
                  A demonstration is different because it can be checked. If a serum spreads into
                  nothing in four seconds, the viewer saw it. If a cream leaves a film, the viewer
                  saw that too — which is precisely why the honest version converts better than the
                  perfect one. The footage has to be allowed to show something real.
                </p>
                <p>
                  The other reason is texture. Texture is the whole product decision in skincare and
                  it barely exists in words. “Gel-cream” tells you almost nothing; a two-second shot
                  of the product breaking between two fingers tells you everything. That is the gap
                  these formats exist to close.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Seven Formats, and What Each One Actually Requires
                </h2>
                <p className="mb-4">
                  These are the formats I work in for beauty and skincare brands. The order below runs
                  roughly from most demonstrative to most narrative, which is also roughly the order
                  of how easy each is to get wrong.
                </p>
                <div className="space-y-5">
                  {FORMATS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 mb-1">
                        {item.number}
                      </p>
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">
                        <span className="font-semibold text-foreground-950">How to shoot it: </span>
                        {item.shoot}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">
                        <span className="font-semibold text-foreground-950">Why it works: </span>
                        {item.detail}
                      </p>
                      <p className="text-sm leading-relaxed text-primary-700">
                        <span className="font-semibold">Where it fails: </span>
                        {item.fails}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  Two of my own portfolio pieces sit inside this list. The Garnier SkinActive micellar
                  cleansing water demo is built around application rather than an ingredient list —
                  the product is on screen doing its job, which is the whole of the argument. The
                  L&apos;Or&eacute;al Paris Telescopic mascara tutorial closes with a before-and-after,
                  which is the honest use of that format: same light, same angle, a visible change
                  that the viewer can judge for themselves.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What Belongs in the Brief — and What Should Stay Open
                </h2>
                <p className="mb-4">
                  Most skincare videos that feel like ads are not badly shot. They are badly briefed:
                  the brand supplied sentences instead of facts, and the creator performed them.
                </p>
                <div className="grid grid-cols-1 gap-5">
                  {BRIEF_ITEMS.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-3">
                        {group.title}
                      </h3>
                      <ul className="space-y-2">
                        {group.points.map((point) => (
                          <li key={point} className="flex items-start gap-3 text-sm text-foreground-600">
                            <span className="w-5 h-5 mt-0.5 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-[10px] font-bold">
                              <i className="ri-check-line" />
                            </span>
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  For the full structure, including the red flags that signal a brief has gone too
                  vague, the{' '}
                  <Link
                    to="/blog/how-to-write-ugc-video-script"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to writing a UGC script that sounds natural
                  </Link>{' '}
                  covers how the brief turns into beats on camera.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Claims to Avoid in Skincare Content
                </h2>
                <p className="mb-4">
                  This is the part of skincare content where good instincts are not enough. A creator
                  is not a regulatory department, and the safest position is a simple one: describe
                  what happened on camera, use the brand&apos;s approved wording where it exists, and
                  leave medical language out entirely.
                </p>
                <div className="space-y-4">
                  {CLAIM_WARNINGS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold mb-2 text-foreground-950 flex items-start gap-2">
                        <span className="w-6 h-6 mt-0.5 flex-shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs">
                          <i className="ri-close-line" />
                        </span>
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  It is also worth agreeing on usage before anything is filmed — organic posting and
                  a whitelisted ad running for months are different deals. The{' '}
                  <Link
                    to="/blog/ugc-usage-rights-and-contracts"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to UGC usage rights
                  </Link>{' '}
                  explains what those terms cover and why they change the quote.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What Changes Between TikTok and Instagram Reels
                </h2>
                <p className="mb-4">
                  The same footage does not automatically work on both. The information is the same,
                  but the entry point and the pace are not.
                </p>
                <div className="space-y-4">
                  {PLATFORM_DIFFERENCES.map((item) => (
                    <div
                      key={item.platform}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.platform}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">
                        {item.detail}
                      </p>
                      <p className="text-sm leading-relaxed text-primary-700">
                        <span className="font-semibold">What tends to fit: </span>
                        {item.adapt}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  I create for both, primarily on TikTok — short-form video is the format I have spent
                  the most time in, and it is where the instinct for native hooks comes from. Every
                  deliverable is shot and edited by me, with no agency or middleman, which also means a
                  re-cut for a second platform is a conversation rather than a project.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Judge a Creator&apos;s Skincare Portfolio
                </h2>
                <p className="mb-4">
                  A beauty portfolio is not the same as a skincare portfolio. Makeup is about
                  transformation and reads well even in a polished, filtered frame; skincare is about
                  texture and application, and a filter removes the evidence. Four things are worth
                  checking before you choose.
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Is the product on screen long enough to actually see it? If the footage is mostly a face talking and the bottle appears twice, the creator has not shown they can demonstrate.',
                    'Is there at least one real application on skin, shot close and in consistent light? That single clip tells you more than ten polished thumbnails.',
                    'Does the set look like one shoot or five? Consistent light and framing across a portfolio usually means the creator controls their setup, which means your deliverable will look deliberate too.',
                    'Ask whether the work was shot unfiltered. A creator who answers that plainly is a creator who will answer the harder questions on the shoot the same way.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-eye-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  If you want the fuller version of that thinking — hooks, formats and calls to action
                  beyond skincare — the{' '}
                  <Link
                    to="/blog/how-to-create-ugc-content-that-converts"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to creating UGC that converts
                  </Link>{' '}
                  goes a layer deeper, and the{' '}
                  <Link
                    to="/beauty-skincare-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    beauty and skincare UGC page
                  </Link>{' '}
                  shows how these formats look in my own work.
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
                Planning a skincare campaign and not sure which format to start with? I&apos;m
                currently accepting collaborations and usually respond within 24 to 48 hours — email{' '}
                <a
                  href="mailto:clairegrace.ugc@gmail.com"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  clairegrace.ugc@gmail.com
                </a>{' '}
                or use the contact form on my{' '}
                <Link
                  to="/#contact"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  home page
                </Link>
                .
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