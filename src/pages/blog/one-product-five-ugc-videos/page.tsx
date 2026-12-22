import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'How to plan, shoot and batch five different UGC videos from a single product — unboxing, demo, routine, story and tutorial — without repeating yourself.';

const ANGLES = [
  {
    number: 'Angle 1',
    title: 'The first-impression unboxing',
    purpose:
      'This one exists to answer "what actually arrives". It suits anything with packaging worth seeing — a multi-pack, a subscription box, a product with parts or a scent or a texture you only understand once it is out of the box. It is weaker for a plain single item that looks exactly like its product photo.',
    shots: [
      'Box or mailer on the surface, closed, in the same light as the rest of the shoot.',
      'Hands opening it — the seal, the tape, the lid. One continuous take if possible.',
      'The insert or card lifted out, then the product revealed at the bottom.',
      'Product lifted into the frame and turned over once so the back and size are visible.',
      'A first reaction, filmed while you are still holding it — not a re-performed one afterwards.',
      'A close detail: the texture, the seams, the fill level, whatever the buyer would peer at in a shop.',
    ],
    native:
      'The reaction has to be the one that actually happened on the first open. Genuine reaction has uneven timing — a pause, a half-sentence, a hand moving before the words. That texture is the only thing separating an unboxing from a person opening a box on cue.',
    avoid:
      'Do not stage a second "first impression" after you already know the product. Do not open a box you have already opened for another video in the same session — viewers notice what has been handled, and the whole format rests on the box being intact.',
  },
  {
    number: 'Angle 2',
    title: 'The product demo',
    purpose:
      'The demo answers "how does it work" with no opinion attached. It is the right angle for anything whose value is mechanical or visible — a seal that holds, a powder that dissolves, a strap that adjusts, a fabric that moves. If the product has no moving part and no visible behaviour, a demo will struggle, and a review will serve you better.',
    shots: [
      'Product in hand at chest height, label toward the camera, one beat of hold.',
      'The action itself, shot close enough that the detail fills the frame — the pour, the buckle, the fold.',
      'A second angle of the same action, even if it is only a slight reposition, so the edit has something to cut to.',
      'The result, framed so it can be judged: the finished mix, the sealed edge, the piece on a body.',
      'A pull-back so the viewer can see the scale of what was just shown.',
    ],
    native:
      'Film the demo as if you are showing a friend in your kitchen, not presenting to a camera. That usually means talking while your hands work rather than stopping to speak, and letting the shot stay on the action a second longer than feels necessary.',
    avoid:
      'Do not describe what the footage already proves. If the seal holds, saying "the seal really holds" over a shot of the seal holding makes the video feel like an ad read. And do not demo a product you have not actually used before the shoot.',
  },
  {
    number: 'Angle 3',
    title: 'Routine integration or GRWM',
    purpose:
      'This is the "where does it fit in my day" angle, and it is the one that earns repurchase. It suits everyday and consumable products — skincare, supplements, food, activewear, accessories — anything bought on repeat as part of a habit rather than once as a decision.',
    shots: [
      'An establishing shot of the routine already in progress, product not yet visible.',
      'The step immediately before the product, so the viewer sees where it slots in.',
      'The product entering the routine, used the way it would normally be used.',
      'The step immediately after, so the viewer sees it did not derail anything.',
      'A second pass of the same moment from a different framing, for the cut.',
      'A closing detail — the shelf, the drawer, the spot where the product now lives.',
    ],
    native:
      'Keep every step that is not the product. A routine video with the boring parts removed is not a routine, it is a product insert. The unglamorous step before and after is exactly what makes the placement believable.',
    avoid:
      'Do not build a routine you do not actually have. Six steps assembled for a shoot read as staged because the timings are wrong — real routines have uneven pace and one step that always takes longer.',
  },
  {
    number: 'Angle 4',
    title: 'The problem-and-solution story',
    purpose:
      'This one carries the emotional reason to care. It suits products where the buyer recognises a specific annoyance — the thing that leaks, the thing that pills, the snack that is gone in four bites. It works less well for products bought on aesthetics, where there is no real friction to open with.',
    shots: [
      'The problem, shown rather than described — the leak, the mess, the awkward moment.',
      'A short beat of frustration, kept brief and real.',
      'The product introduced as the alternative, not as a hero.',
      'The same problem moment again, this time solved, in the same framing as the first.',
      'A final line to camera, in your own words, on whether it actually solved it.',
    ],
    native:
      'Show the problem at the same scale and in the same light as the solution. Half the reason these videos fail is that the "before" is filmed badly on purpose and the "after" is filmed like a campaign — the comparison has to be honest to land.',
    avoid:
      'Do not invent a problem to create a story, and do not claim an outcome the product cannot back up. If the product improved one specific annoyance, say that — not that it changed your skin, your energy or your health.',
  },
  {
    number: 'Angle 5',
    title: 'The how-to tutorial',
    purpose:
      'The tutorial is the saveable one. It suits anything with a step sequence — a recipe, a skincare order, a styling formula, a setup. It is the strongest angle for a product whose value only becomes clear once you know how to use it properly, and the weakest for something you just open and use.',
    shots: [
      'The finished result first, held or shown for two seconds — this is what earns the watch.',
      'Each step in order, one shot per step, with the product in frame for the steps it belongs to.',
      'One step shot from above or closer, so the tutorial reads as taught rather than vlogged.',
      'The result again, next to the opening shot, so the viewer sees the loop close.',
      'A single clear instruction to camera about the one step people get wrong.',
    ],
    native:
      'Say the step numbers out loud while you do them. Tutorials feel native when the viewer could follow along without pausing, and numbering is the cheapest way to get there without a script.',
    avoid:
      'Do not over-script the instructions into ad copy. "Apply generously for best results" is not a step, it is a claim — say the actual amount, the actual order, the actual time.',
  },
];

const BATCH_STEPS = [
  {
    step: '1',
    title: 'Shoot the unboxing first',
    detail:
      'Before anything is opened. Once the packaging is broken, that angle is gone for the session, and a re-sealed box looks re-sealed on camera. Everything else can be reshot later in the day; this cannot.',
  },
  {
    step: '2',
    title: 'Then the demo, while the product is out',
    detail:
      'The product is already unpacked and in your hands, so the demo follows without a reset. Keep the same surface and the same light for both, which also makes the two videos feel like they came from the same place.',
  },
  {
    step: '3',
    title: 'Then the routine, before changing',
    detail:
      'Shoot this in the wardrobe and setting you are already in. Changing outfits between angles is what breaks the batch — one look per session keeps the set consistent and saves you a full reset halfway through.',
  },
  {
    step: '4',
    title: 'Then the problem-and-solution story',
    detail:
      'This one is the most flexible on location but the least flexible on honesty, so shoot it while you still remember exactly what the real problem was. It is the angle that suffers most from being filmed last, tired, with the story reconstructed.',
  },
  {
    step: '5',
    title: 'Then the tutorial, with the result already made',
    detail:
      'Film the finished result first, then work backwards through the steps. Filming the payoff while the product is fresh and the light is still good is worth more than shooting strictly in order.',
  },
  {
    step: '6',
    title: 'Organise the files as you go',
    detail:
      'One folder per angle, named for the product and the angle, with the raw clips and the final export kept apart. On a five-video delivery this is the difference between sending a clean package and spending an evening renaming files.',
  },
];

const HONESTY_POINTS = [
  {
    title: 'Show what the camera can prove',
    detail:
      'Texture, application, fit, portion, how something pours or behaves — all of it is verifiable in the footage, which means it is safe to say and hard to argue with. Build the claims that matter out of what the viewer can see.',
  },
  {
    title: 'No fabricated before-and-after',
    detail:
      'A "before" filmed in bad light and an "after" filmed in good light is a fabricated comparison, even when the product genuinely worked. If you shoot a before-and-after, match the framing, the light and the time of day, and keep the change to something the footage can actually demonstrate.',
  },
  {
    title: 'No health or medical promises',
    detail:
      'Cures, treatments, guaranteed results and body-change claims are the brand’s call and their advisor’s call, not something to improvise on camera. Where the brief requires a claim, use the brand’s approved wording exactly and do not extend it.',
  },
  {
    title: 'Let the brand approve claims in the brief',
    detail:
      'The brief is where claims should be settled — what can be said, what must be said, and what must never be said. Getting that list before the shoot protects the brand from a deliverable it cannot run, and protects the creator from being asked for something on the day that they should not say.',
  },
];

const PLATFORM_NOTES = [
  {
    platform: 'TikTok',
    detail:
      'The unboxing and the problem-and-solution story tend to travel furthest here, because both open on something happening rather than something being explained. Cut the opening tighter and let the reaction stay unpolished — the rough edge is the format.',
  },
  {
    platform: 'Instagram Reels',
    detail:
      'The tutorial and the routine integration tend to sit better here, where saves and repeat views matter more than a fast scroll-stop. The same footage usually needs a slightly slower open, a clearer caption for the muted viewer, and a result shown earlier.',
  },
  {
    platform: 'Same session, two edits',
    detail:
      'The five angles are shot once. The difference between platforms lives in the edit — the first two seconds, the caption placement, the pacing — not in a second shoot. Shooting a separate set for each platform is the fastest way to burn a batch session for no gain.',
  },
];

const FAQS = [
  {
    q: 'Do all five videos need to be different lengths?',
    a: 'No. Length should follow what the angle needs, and several of them will land at a similar duration. The unboxing and the story usually want a little more room because they carry a reaction; the demo and the tutorial are tighter because they are built around an action. Cutting a demo to a fixed length just to vary the numbers makes it worse, not more varied.',
  },
  {
    q: 'Can the same five angles work for a product I have already filmed?',
    a: 'Usually yes, with one exception. The unboxing cannot be reused honestly once the packaging is open, so if that angle was already shot, replace it with a detail-led close-up instead of re-enacting the reveal. The other four are formats rather than moments, which means they can be shot again with a different hook or setting.',
  },
  {
    q: 'How much product do I need for a five-video session?',
    a: 'Enough that nothing is staged out of a single empty unit. For anything consumable, plan on at least two so the demo and the tutorial are not fighting over the same half-used item, and so the unboxing box stays intact while the rest of the shoot uses a second one.',
  },
  {
    q: 'Should the wardrobe and background really stay the same across all five?',
    a: 'Yes, and it is the single easiest thing to get right. One look, one surface, one light source makes five videos read as a set a brand can run together. Five different outfits in five different rooms makes them read as five unrelated creators, which is the opposite of what a batch delivery is for.',
  },
];

export default function OneProductFiveUgcVideos() {
  useSeo({
    title: "One Product, Five UGC Videos: A Creator's Shot List",
    description: META_DESCRIPTION,
    canonicalUrl: 'https://clairegracemedia.com/blog/one-product-five-ugc-videos',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How to Turn One Product Into Five UGC Videos',
      description: META_DESCRIPTION,
      datePublished: '2026-12-17',
      dateModified: '2026-12-17',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      mainEntityOfPage: 'https://clairegracemedia.com/blog/one-product-five-ugc-videos',
      url: 'https://clairegracemedia.com/blog/one-product-five-ugc-videos',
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
              <span className="section-label">Blog &middot; Production</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                How to Turn One Product Into Five UGC Videos
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>December 17, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                You can get five usable UGC videos out of a single product if you plan the five
                angles before you film anything: a first-impression unboxing, a product demo, a
                routine integration, a problem-and-solution story and a how-to tutorial. Each one
                answers a different question a buyer has, so none of them repeats another. Then shoot
                them in one batch, in a fixed order, with the same wardrobe, background and light
                source, so the set looks like it came from one creator instead of five. Planning the
                angles first is what makes the batch possible — deciding them mid-shoot is how you
                end up with five versions of the same video.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Why Five Angles Beats Five Videos of the Same Thing
                </h2>
                <p className="mb-4">
                  Most product content fails not because it is badly made but because it only answers
                  one question. A demo answers &quot;how does it work&quot;. It does not answer
                  &quot;will I use it&quot;, &quot;is it worth the money&quot; or &quot;what does it
                  look like in real life&quot;. Those are four separate buying questions and they
                  need four separate videos, which is why the cheapest way to satisfy them is one
                  shoot with a planned shot list rather than four separate orders.
                </p>
                <p className="mb-4">
                  There is a trade-off, and it is worth naming. Five angles from one product share a
                  weakness: they all feature the same item, in the same room, in the same outfit. If
                  a brand runs all five back to back in one week, the repetition is visible. The fix
                  is not to change everything between them — that destroys the batch advantage — but
                  to vary the hook and the opening frame so each video enters the feed from a
                  different direction.
                </p>
                <p>
                  The other trade-off is time. A batch session is longer than a single-video shoot and
                  much shorter than five separate ones, because the setup happens once. That is the
                  whole argument for it.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Five Angles, With the Shot List for Each
                </h2>
                <p className="mb-4">
                  These are the five I plan for before a batch session. Each entry covers what the
                  angle is actually for, the shots to get in order, the one thing that makes it feel
                  native, and what to avoid — because the failure mode is where most of the craft
                  lives.
                </p>
                <div className="space-y-5">
                  {ANGLES.map((angle) => (
                    <div
                      key={angle.title}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 mb-1">
                        {angle.number}
                      </p>
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {angle.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-3">
                        <span className="font-semibold text-foreground-950">What it is for: </span>
                        {angle.purpose}
                      </p>
                      <p className="text-xs font-semibold uppercase tracking-wider text-foreground-500 mb-2">
                        Shot list, in order
                      </p>
                      <ul className="space-y-2 mb-3">
                        {angle.shots.map((shot) => (
                          <li
                            key={shot}
                            className="flex items-start gap-3 text-sm text-foreground-600"
                          >
                            <span className="w-5 h-5 mt-0.5 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-[10px] font-bold">
                              <i className="ri-camera-line" />
                            </span>
                            <span className="leading-relaxed">{shot}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">
                        <span className="font-semibold text-foreground-950">
                          What makes it feel native: {' '}
                        </span>
                        {angle.native}
                      </p>
                      <p className="text-sm leading-relaxed text-primary-700">
                        <span className="font-semibold">What to avoid: </span>
                        {angle.avoid}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Batch All Five in One Session
                </h2>
                <p className="mb-4">
                  The order matters because one of the five is permanently consumed by shooting it.
                  Start with the unboxing while the packaging is still sealed, then move down the
                  list. Everything after the first angle can be reshot; nothing before it can.
                </p>
                <div className="space-y-4">
                  {BATCH_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50 flex items-start gap-4"
                    >
                      <span className="w-8 h-8 flex-shrink-0 rounded-full bg-primary-500 text-background-50 font-display text-sm font-bold flex items-center justify-center">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground-950 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  Two practical notes on keeping the set consistent. Set your light once and leave it —
                  moving a ring light between angles is the most common reason five videos from one
                  session end up looking like five different shoots. And keep a single wardrobe change
                  at most; if a routine angle genuinely needs activewear, shoot it at the end so the
                  rest of the session stays in one look.
                </p>
                <p className="mt-4">
                  Because I shoot and edit every deliverable myself with no agency or middleman in
                  between, a batch like this stays in one pair of hands from the shot list to the
                  export. If the opening frame of the demo needs redoing, it is a five-minute pickup
                  rather than a new job.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Honesty and Claims: The Part That Protects Both Sides
                </h2>
                <p className="mb-4">
                  Five videos from one product multiply whatever is in them, including anything you
                  should not have said. The rule that keeps this manageable is simple: build the
                  claims out of what the camera can verify, and let the brand settle the rest in the
                  brief.
                </p>
                <div className="space-y-4">
                  {HONESTY_POINTS.map((item) => (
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
                  If your five videos are going to be briefed rather than improvised, the{' '}
                  <Link
                    to="/blog/how-to-brief-ugc-creator-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to briefing a UGC creator
                  </Link>{' '}
                  covers what belongs in the brief and what should stay open. The{' '}
                  <Link
                    to="/blog/how-to-write-ugc-video-script"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    script structure guide
                  </Link>{' '}
                  is the companion piece — how to write talking points for each of these five so they
                  sound spoken rather than read.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Tailoring the Same Five Angles to TikTok and Reels
                </h2>
                <p className="mb-4">
                  The five angles are shot once. What changes between platforms is the edit, and it is
                  worth deciding which two or three of the five you actually want on each one rather
                  than posting all five everywhere.
                </p>
                <div className="space-y-4">
                  {PLATFORM_NOTES.map((item) => (
                    <div
                      key={item.platform}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.platform}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Planning the Angles for Your Product
                </h2>
                <p className="mb-4">
                  Fashion, lifestyle and wellness are the niches my content focuses on, and the batch
                  approach works across all three because the five angles map onto product types
                  rather than categories. I have worked with brands including Clean Simple Eats,
                  SkinnyPop Popcorn, Garnier SkinActive and L&apos;Or&eacute;al Paris, and I create
                  vertical short-form video for TikTok and Instagram Reels — organic UGC, product
                  demos and reviews, unboxings, tutorials, before-and-after, and narrated lifestyle
                  content such as mornings, GRWM and day-in-the-life videos.
                </p>
                <p className="mb-4">
                  Where a product sits in a specific category, the format logic is covered in more
                  depth elsewhere: the{' '}
                  <Link
                    to="/blog/skincare-ugc-video-ideas"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    skincare UGC video ideas
                  </Link>{' '}
                  guide for texture-and-application products, and the{' '}
                  <Link
                    to="/beauty-skincare-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    beauty and skincare UGC page
                  </Link>{' '}
                  for what a beauty delivery actually includes.
                </p>
                <p>
                  One thing worth deciding before a batch session rather than after: how many of the
                  five you actually want. Not every product needs all five — a plain single item
                  rarely earns an unboxing, and a product with no step sequence rarely earns a
                  tutorial. Four strong angles beat five where one is padded.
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
                Have a product you want to turn into a set of videos rather than one? I&apos;m
                currently accepting collaborations and usually respond within 24 to 48 hours — email{' '}
                <a
                  href="mailto:clairegrace.ugc@gmail.com"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  clairegrace.ugc@gmail.com
                </a>{' '}
                with the product and what you need, or use the contact form on my{' '}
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