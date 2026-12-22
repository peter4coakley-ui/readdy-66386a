import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'From taste tests to recipe integrations, these food and beverage UGC formats show the product in use, plus what belongs in the brief and which claims to avoid.';

const FORMATS = [
  {
    number: 'Format 1',
    title: 'The taste test and reaction',
    how:
      'Open on the packaging, then the first bite or sip on camera, reaction included. Do not cut the moment of chewing — that is where the viewer reads texture, and a fast cut there reads as hiding something. Keep the wrap and the second bite in frame so the portion is visible.',
    fits:
      'Best for snacks, drinks, and anything whose appeal lives in the first impression. It is the format that answers "what does this actually taste like" without the brand having to describe flavour in a caption.',
    fails:
      'It fails when the reaction is performed. A scripted "oh my gosh" is readable in half a second, and it poisons the credibility of everything after it.',
  },
  {
    number: 'Format 2',
    title: 'The recipe or meal integration',
    how:
      'The product is one ingredient in something the creator was going to make anyway — a sauce, a bowl, a smoothie, a snack plate. Show enough of the process that the dish makes sense, then show the finished plate and the first bite.',
    fits:
      'Best for pantry staples, sauces, supplements that mix into something, and anything that is easier to understand cooked than raw. This is also the format that survives being watched twice, which helps with saves.',
    fails:
      'It fails when the product gets three seconds in a fifteen-step recipe. If the viewer cannot tell what changed because of it, the video is a cooking video with a logo in it.',
  },
  {
    number: 'Format 3',
    title: 'The first-impression unboxing',
    how:
      'Box arriving, opening, the reveal, the first look at the packaging and the first taste. Keep the order as it happens rather than reshooting for a cleaner take. Show the size next to a hand or a familiar object so portion is legible.',
    fits:
      'Best for new launches, variety packs, and subscription boxes where the reveal is part of the appeal. It also answers the doubts that stop a purchase: how much is actually in there, and what does the packaging feel like.',
    fails:
      'It fails when the product has clearly been opened before. Viewers notice resealed boxes, and a fake first impression undercuts the entire tone.',
  },
  {
    number: 'Format 4',
    title: 'The morning or meal-prep routine',
    how:
      'The product appears at the point in a real routine where it belongs — breakfast, a packed lunch, a post-workout shake, a Sunday prep session. Show the steps before and after it so the viewer sees the position, not just the product.',
    fits:
      'Best for wellness products, drinks, breakfast items and anything bought on repeat. Repurchase is decided inside routines, and a believable routine is a better argument than a flavour description.',
    fails:
      'It fails when the routine is staged so the product can be the only thing happening. A routine with one step in it is an ad, and it reads like one.',
  },
  {
    number: 'Format 5',
    title: 'The grocery haul',
    how:
      'A real shop, a real basket, the product picked up and put in with everything else. Film the shelf, the price-adjacent context if the store allows it, and the moment it goes in the fridge at home.',
    fits:
      'Best for everyday grocery items and brands trying to look like a normal purchase rather than a special occasion. It places the product next to things the viewer already buys, which is quiet but effective positioning.',
    fails:
      'It fails when the haul is clearly one aisle and seven sponsored items. A haul needs to look like somebody actually shops, or it stops being a haul.',
  },
  {
    number: 'Format 6',
    title: 'The sensory close-up',
    how:
      'Macro framing on the thing that sells it: the pour, the steam, the crumb, the crunch, the fizz, the sauce pulling off a spoon. Nothing moves but the product. This is the one format where a tripod matters more than a personality.',
    fits:
      'Best for drinks, baked goods, sauces, and anything with a sound or a texture worth hearing. Food is bought with the eyes and the ears long before it is bought with the mouth.',
    fails:
      'It fails when the audio is replaced with a music bed. Half of a crunch is the sound of the crunch, and muting it removes the reason the format exists.',
  },
  {
    number: 'Format 7',
    title: 'The honest comparison or swap',
    how:
      'The product against whatever the creator was using before, in the same setting, with the same portion and the same light. Say plainly which one won and why, and be willing to say it was close.',
    fits:
      'Best for crowded categories where the viewer already has a habit — a different snack, a different drink, a different protein option. It is the format that meets a real objection instead of talking past it.',
    fails:
      'It fails when the comparison is rigged. If the old product is filmed badly and the new one beautifully, the viewer is watching a lighting test, not a comparison, and the comments will say so.',
  },
];

const BRIEF_ITEMS = [
  {
    title: 'What the brief should specify',
    points: [
      'The product name, the format, and the exact variant or flavour being filmed.',
      'The features and talking points the brand actually wants said, in plain language rather than marketing sentences.',
      'The claims the brand has approved and can substantiate — worded as the brand wants them spoken.',
      'Any mandatory disclosure and where it needs to sit on screen.',
      'A loose shot list of the moments that must exist: the pour, the first bite, the finished plate, the pack in hand.',
      'Deliverable count, aspect ratio, length guidance, usage rights and the final deadline.',
      'When the product ships, because the filming date has to follow the delivery, not the other way around.',
    ],
  },
  {
    title: 'What the brief should leave open',
    points: [
      'The opening line and the wording of the call to action.',
      'The kitchen, the setting, the outfit, and the order the shots are filmed in.',
      'How the honest detail is phrased — a real observation about texture or portion cannot be written from an office.',
      'Whether the creator eats or drinks on camera in one take or across several, which changes how natural it looks.',
    ],
  },
];

const CLAIM_WARNINGS = [
  {
    title: 'No health or medical claims',
    detail:
      'Language that implies a food or supplement treats, prevents or manages a condition belongs to regulated territory. A creator should never say it and a brand should never ask for it, regardless of what the product label says.',
  },
  {
    title: 'No structure or function claims without sign-off',
    detail:
      'Phrases like supports immunity, boosts metabolism or helps you sleep are claims, not descriptions. They need to be approved for the specific product and market before anyone says them on camera.',
  },
  {
    title: 'No nutrition numbers without substantiation',
    detail:
      'If a brand wants a figure in the video — grams of protein, calories, a percentage — it has to come with the label or the study behind it. A creator cannot verify it, so the brand has to supply it and own it.',
  },
  {
    title: 'No exaggerated promises',
    detail:
      'Anything implying a guaranteed outcome, a dramatic transformation, or a result that is typical will read as a promise the brand has to stand behind. Keep the language sensory and personal instead.',
  },
  {
    title: 'No before-and-after framing for health outcomes',
    detail:
      'A before-and-after works for a haircut or a skincare finish. Applied to weight, energy or a health marker, it becomes a claim no creator should be making and no brand should be requesting.',
  },
];

const PRODUCTION_NOTES = [
  {
    title: 'Shoot vertical, frame for a phone',
    detail:
      '9:16 from the start, with the product inside the middle of the frame rather than at the edges where interface elements sit. Food is often shot too wide because it looks good on a monitor — on a phone, wide food reads as small food.',
  },
  {
    title: 'Hook in the opening seconds',
    detail:
      'The first frame has to work without sound. Put the product, the pour or the first bite on screen immediately rather than opening on a face explaining what is about to happen.',
  },
  {
    title: 'Keep the real sound',
    detail:
      'Crunches, pours, fizz and sizzle are content, not background. Captions can carry the words; the audio should carry the food.',
  },
  {
    title: 'Caption everything, keep it out of the way',
    detail:
      'Most viewers watch muted. Captions belong inside the safe area, away from the product, and they should not cover the moment the product is being used.',
  },
  {
    title: 'Leave room for the creator’s delivery',
    detail:
      'A brief that supplies sentences produces a performance. A brief that supplies facts produces a person talking about something they just tasted — which is the entire reason a brand hires a creator instead of making the ad itself.',
  },
];

const MEASUREMENT = [
  {
    metric: 'Watch time and hold rate',
    detail:
      'The first question is whether people stayed past the hook. A food video that loses viewers in the first two seconds usually has the product arriving too late, not a bad product.',
  },
  {
    metric: 'Saves and shares',
    detail:
      'Saves say the viewer intends to buy or make this. Shares say it was worth showing someone else. A recipe integration tends to earn saves; a taste test tends to earn shares.',
  },
  {
    metric: 'Click-through',
    detail:
      'Useful when the video sits next to a link — a product page, a store locator, a recipe. Without a destination, this number tells you nothing.',
  },
  {
    metric: 'Conversion, when it runs as an ad or on a product page',
    detail:
      'The number that matters commercially, and the one that needs the most context. Judge it against the brand’s own previous creative, in the same placement, rather than against a benchmark from somewhere else.',
  },
];

const FAQS = [
  {
    q: 'Does food UGC need a full script?',
    a: 'No. What it needs is a set of facts and a shot list: what the product is, what the brand wants said, which moments must be captured, and which claims are off limits. The words in between are better when the creator says them in their own order after actually tasting the product. A word-for-word script is the fastest way to make a food video sound like a radio ad.',
  },
  {
    q: 'Can a creator say a product is healthy?',
    a: 'That depends entirely on the product, the market and the substantiation behind it, which is a question for the brand’s own legal or regulatory advisor rather than a creator. The safe creative habit is to describe what happened on camera — how it tasted, how it mixed, how it fit into a meal — and to use only the brand’s approved wording where a claim is required.',
  },
  {
    q: 'How many variations should a brand order for testing?',
    a: 'Enough to compare, which usually means two or three variations of the same product rather than one video of three products. Change one thing between them — the hook, the format, or the first frame — so the difference in results can be attributed to something. A single video tells you whether that video worked, not whether the approach works.',
  },
  {
    q: 'Does the product have to be cooked on camera?',
    a: 'Only if cooking is the point. A sauce can be shown poured over something already made, a snack can be eaten straight from the pack, and a drink can be poured over ice. Cooking earns its screen time when the process is the reason to buy; otherwise it slows the video down and buries the product in a recipe.',
  },
];

export default function FoodBeverageUgcVideoIdeas() {
  useSeo({
    title: 'Food & Beverage UGC Ideas That Show the Product',
    description: META_DESCRIPTION,
    canonicalUrl: 'https://clairegracemedia.com/blog/food-beverage-ugc-video-ideas',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Food and Beverage UGC Video Ideas That Actually Show the Product',
      description: META_DESCRIPTION,
      datePublished: '2026-12-03',
      dateModified: '2026-12-03',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      mainEntityOfPage: 'https://clairegracemedia.com/blog/food-beverage-ugc-video-ideas',
      url: 'https://clairegracemedia.com/blog/food-beverage-ugc-video-ideas',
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
                Food and Beverage UGC Video Ideas That Actually Show the Product
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>December 3, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                The strongest food and beverage UGC shows the product being opened, poured, cooked,
                tasted or used in a real setting, so the viewer can judge texture, portion and appeal
                without taking anyone&apos;s word for it. That is the whole job. The formats that
                consistently do it are the taste test, the recipe or meal integration, the
                first-impression unboxing, routine placement, the grocery haul, sensory close-ups and
                the honest comparison. Each one needs a tight brief and the creator&apos;s own voice,
                and the tension between those two things is where most of this work is won or lost.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Why Food and Beverage Needs Visual Proof
                </h2>
                <p className="mb-4">
                  Food is the category where description is weakest and footage is strongest. A
                  caption can say a snack is crunchy, a drink is refreshing, a sauce is rich — and
                  none of it lands, because every product in the aisle says the same three things.
                  The viewer cannot verify a word of it, so it becomes background noise in under two
                  seconds of scrolling.
                </p>
                <p className="mb-4">
                  A camera changes the equation because the evidence becomes checkable. A crunch is
                  audible. A pour is visible. Steam rising off a bowl tells you something a
                  temperature claim cannot. Portion size is the single most common doubt in food
                  purchases, and it is answered instantly by a hand, a plate or a normal-sized mug in
                  frame.
                </p>
                <p>
                  Texture is the other half of it. Food is bought on how it feels in the mouth, and
                  texture barely exists in words — &quot;crumbly&quot;, &quot;chewy&quot;,
                  &quot;crisp&quot; are three adjectives covering a hundred products. A two-second
                  close-up of a bite resolves what a paragraph cannot. That gap is precisely what these
                  formats exist to close, which is also why the same argument works on the{' '}
                  <Link
                    to="/blog/skincare-ugc-video-ideas"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    skincare side of this work
                  </Link>{' '}
                  — demonstration beats description every time.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Seven Formats, and When Each One Fits
                </h2>
                <p className="mb-4">
                  These are the formats I work in for food, snack, drink and wellness products. The
                  order runs roughly from most immediate to most considered, which is also roughly
                  the order of how easy each is to get wrong.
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
                        <span className="font-semibold text-foreground-950">How it works: </span>
                        {item.how}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">
                        <span className="font-semibold text-foreground-950">When it fits: </span>
                        {item.fits}
                      </p>
                      <p className="text-sm leading-relaxed text-primary-700">
                        <span className="font-semibold">Where it fails: </span>
                        {item.fails}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  Two of my own portfolio pieces sit inside this list. The Clean Simple Eats video is
                  built as an unboxing and first-impression review of clean-ingredient food, which
                  puts the packaging, the portion and the first taste on screen in the order a real
                  buyer would meet them. The SkinnyPop Popcorn piece uses the product inside a normal
                  lifestyle moment rather than an isolated taste test, which suits a snack that is
                  bought to be eaten while something else is happening.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What Belongs in the Brief — and What Should Stay Open
                </h2>
                <p className="mb-4">
                  Most food videos that feel like ads are not badly shot. They are badly briefed: the
                  brand supplied sentences instead of facts, and the creator performed them. The split
                  below is the one that keeps a video both accurate and watchable.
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
                    to="/blog/how-to-brief-ugc-creator-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to briefing a UGC creator
                  </Link>{' '}
                  goes through it line by line rather than repeating it here.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Claims to Avoid in Food and Beverage Content
                </h2>
                <p className="mb-4">
                  This is the part of the work where instinct is not enough, and where creators are
                  routinely put in an awkward position by a brief that asks for something the product
                  cannot legally say. Everything in this section should be cleared with the
                  brand&apos;s own legal or regulatory advisor — this is not legal advice, and a
                  creator is not a regulatory department. The safest creative position is a simple
                  one: describe what happened on camera, use the brand&apos;s approved wording where a
                  claim exists, and leave the rest out.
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
                  Usage rights belong in the same conversation, because organic posting and a
                  whitelisted ad running for months are different deals at different prices. Say the
                  scope up front rather than discovering it after the shoot.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Platform-Native Production Notes
                </h2>
                <p className="mb-4">
                  The format is the strategy; the production is what makes it feel native. Five
                  habits separate food content that belongs in a feed from food content that looks
                  like a commercial cut down to size.
                </p>
                <div className="space-y-4">
                  {PRODUCTION_NOTES.map((item) => (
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
                  I create for TikTok and Instagram Reels, both vertical and both short-form, and the
                  two are not interchangeable — the same footage needs a different entry point on
                  each. Every deliverable is shot and edited by me with no agency or middleman in
                  between, which means a re-cut for a second placement is a conversation rather than a
                  project.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Measure Food and Beverage UGC
                </h2>
                <p className="mb-4">
                  Four numbers are worth looking at, and which one leads depends on what the video was
                  supposed to do. Judging a single video on views alone tells you almost nothing about
                  whether the format works.
                </p>
                <div className="space-y-4">
                  {MEASUREMENT.map((item) => (
                    <div
                      key={item.metric}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.metric}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  The habit that makes all of this useful is testing hooks and formats rather than
                  videos: order two or three variations of the same product, change one thing between
                  them, and compare against the brand&apos;s own previous creative instead of a
                  benchmark pulled from somewhere else. The{' '}
                  <Link
                    to="/blog/measure-ugc-performance"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    fuller guide to measuring UGC performance
                  </Link>{' '}
                  breaks the method down step by step.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What to Look for in a Food or Wellness Creator
                </h2>
                <p className="mb-4">
                  Food content is a niche, not a genre, and a creator who can make a good lifestyle
                  video does not automatically make a good food video. Three things are worth checking
                  before you choose.
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Is the product actually on screen, doing something? If the footage is mostly a face talking and the pack appears twice, you have not seen whether the creator can demonstrate anything.',
                    'Does the food look like food? Consistent light, a normal kitchen and a visible portion usually mean the creator controls their own setup, which means your deliverable will look deliberate too.',
                    'Does the portfolio cover the category you are in? Snacks, drinks, pantry staples and supplements each need a slightly different instinct, and a creator whose work already sits in your aisle will spend less time learning the brief.',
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
                  My own content focuses on lifestyle, wellness, clean-ingredient food, beauty,
                  fitness and fashion — the overlap between food and everyday routine is where most of
                  it lives. I have worked with brands including Clean Simple Eats and SkinnyPop
                  Popcorn, plus Garnier SkinActive and L&apos;Or&eacute;al Paris on the beauty side,
                  and I shoot, edit and deliver everything myself. If your product sits closer to
                  wellness than to snacks, the{' '}
                  <Link
                    to="/wellness-ugc-creator"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    wellness UGC page
                  </Link>{' '}
                  covers that work directly.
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
                Planning a food or beverage campaign and not sure which format to start with?
                I&apos;m currently accepting collaborations and usually respond within 24 to 48 hours
                — email{' '}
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