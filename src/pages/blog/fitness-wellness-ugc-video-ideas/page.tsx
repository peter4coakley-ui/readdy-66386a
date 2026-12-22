import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'Fitness and wellness UGC ideas that actually demonstrate the product — pre-workout, in-session, recovery, hydration and activewear — and how to film them to feel native.';

const IDEA_GROUPS = [
  {
    number: 'Idea group 1',
    title: 'Pre-workout and the morning routine',
    how:
      'The product appears at the moment it is actually used — the scoop into the shaker, the bottle off the shelf, the gym bag being packed. Film the two or three steps around it so the viewer can see where it sits in a morning rather than being told it fits one.',
    fits:
      'Best for pre-workout, hydration mixes, supplements taken first thing, protein and breakfast products. The routine is the argument here: repurchase is decided by whether something earned a permanent slot in a day.',
    fails:
      'It fails when the routine is staged down to a single step. A morning routine with one action in it is not a routine, it is a product on a counter with better lighting.',
  },
  {
    number: 'Idea group 2',
    title: 'In-session, mid-workout',
    how:
      'The product used while the workout is happening: a sip between sets, a strap adjusted, a mat laid out, a towel thrown down. Shoot handheld and don’t polish the light — the credibility of this format comes from looking like it was filmed by someone in the middle of training.',
    fits:
      'Best for activewear, equipment, grips, bottles, and anything whose value only becomes obvious under effort. This is the format where the product has to survive being used, and showing that is the whole point.',
    fails:
      'It fails when the set is clearly being performed for the camera. If the framing is perfect and the breath is controlled, viewers read it as an ad shoot, not as training.',
  },
  {
    number: 'Idea group 3',
    title: 'Recovery and the wind-down',
    how:
      'The stretch, the foam roll, the post-session shake, the winding down at night. Slower pacing, quieter audio, fewer cuts. The change in rhythm is what makes recovery content feel different from workout content — the edit itself signals what part of the day this is.',
    fits:
      'Best for recovery drinks, magnesium and sleep-adjacent wellness products, massage tools, and anything positioned around rest rather than performance.',
    fails:
      'It fails when it is cut like a workout video. Fast cuts and a loud track on a recovery product tell the viewer the brand has not decided who the product is for.',
  },
  {
    number: 'Idea group 4',
    title: 'Hydration and supplements',
    how:
      'Mix it, shake it, pour it, drink it. Show the powder, the water, the colour change, the shaker in a gym bag. Hydration is a visual product — the dissolve and the pour are the demo, and a supplement sachet or tub is mostly packaging until someone opens it.',
    fits:
      'Best for electrolyte powders, drink mixes, capsules and single-serve sachets. Anything that arrives as packaging needs an opening on camera or the viewer never sees the product itself.',
    fails:
      'It fails when the taste is described instead of shown. If the brand cannot film the product changing state — dissolving, pouring, mixing — the video becomes a person holding a tub and saying it tastes good.',
  },
  {
    number: 'Idea group 5',
    title: 'Activewear and GRWM',
    how:
      'Getting dressed for training is a routine the audience already recognises: what goes on first, how the fit sits, how it moves. Show the piece in motion — a squat, a reach, a walk — because fit is only visible when the fabric has to work.',
    fits:
      'Best for leggings, tops, sports bras, shoes and accessories. Activewear is bought on how it moves and how it looks in a mirror, both of which are pure video formats.',
    fails:
      'It fails when the piece is only shown standing still. A static shot of a legging tells the buyer nothing about the seam, the rise or the opacity, which are the three things they are actually worried about.',
  },
  {
    number: 'Idea group 6',
    title: 'Before-and-after without health claims',
    how:
      'Keep the change to things the camera can verify: the outfit fitting differently, the same pose in the same light, a habit tracked over a week, a product emptied rather than a body transformed. Show the process footage so the result is not the only thing on screen.',
    fits:
      'Best for habit-based wellness products, activewear sizing, and anything where consistency is the story. It works because it stays inside what the footage can prove.',
    fails:
      'It fails — and should not be attempted — when the before-and-after is about weight, body composition, energy, sleep quality or any health outcome. That moves the video from demonstration into a claim neither the creator nor the brand should be making.',
  },
];

const FORMAT_TYPES = [
  {
    type: 'Product demo',
    detail:
      'The product used, plainly, with no opinion attached. Good when the mechanism is the selling point — a strap that adjusts, a bottle that does not leak, a powder that dissolves cleanly. It is the most repeatable format and the easiest to brief.',
  },
  {
    type: 'Review',
    detail:
      'The product used and then judged, in the creator’s own words, including what did not work. A review has to be allowed to be mixed or it stops being a review. Brands that brief for a review and then edit out every caveat end up with a demo wearing a review’s clothes.',
  },
  {
    type: 'Narrated lifestyle',
    detail:
      'Voiceover over footage of a real routine — the morning, the session, the wind-down — with the product placed inside it. This is the format that builds familiarity rather than answering a single question, and it is the one that suits wellness products best, because most of them are bought by repetition rather than by a single decision.',
  },
];

const CRAFT_NOTES = [
  {
    title: 'Put the product in the first three seconds',
    detail:
      'Fitness content loses viewers faster than almost any other category because the audience is scrolling between sets. Opening on a face saying "so I tried this" spends the most expensive seconds in the video on nothing. Open on the product already doing something.',
  },
  {
    title: 'Frame for a phone held at arm’s length',
    detail:
      'Vertical 9:16, subject in the middle of the frame, product inside the safe area rather than near the top or bottom edge where the interface sits. Gym footage is usually shot too wide because the room looks good on a laptop — on a phone, a wide gym reads as a small person far away.',
  },
  {
    title: 'Script the facts, not the sentences',
    detail:
      'Give the video three or four things that must be said and let the wording happen on the day. A word-for-word script is audible in fitness content faster than anywhere else, because the voice has to compete with breathing.',
  },
  {
    title: 'Keep the room sound',
    detail:
      'A dropped weight, a breath, a shaker rattling, shoes on a treadmill — these carry more credibility than any music track. Music can sit underneath, but muting the room removes the evidence that anyone was actually training.',
  },
  {
    title: 'Caption for the muted viewer',
    detail:
      'Most people watch with sound off in public. Captions go inside the safe area, away from the product and away from the hands, and they should not cover the one moment the product is being used.',
  },
  {
    title: 'Let the pacing match the format',
    detail:
      'Workout content earns fast cuts; recovery content does not. If every video is cut at the same rhythm regardless of what it is selling, the feed starts to look like one long ad with different products in it.',
  },
];

const MISTAKES = [
  {
    title: 'Showing the product on a counter',
    detail:
      'The single most common failure. A tub, a bottle or a folded legging on a clean surface is a packshot, and a packshot tells a viewer nothing they could not learn from the product page. The product has to be in a hand, on a body, or mid-use.',
  },
  {
    title: 'Copying a fitness-influencer edit',
    detail:
      'Fast cuts, a beat drop and a montage are influencer grammar, and they signal reach rather than demonstration. Borrowing that edit for a UGC deliverable makes the video feel like a smaller version of an ad, which is the opposite of why a brand hires a creator.',
  },
  {
    title: 'Leaning on results instead of use',
    detail:
      'A video built around a transformation has to make a claim, and most fitness and wellness claims cannot be made honestly by a creator. A video built around use only has to be accurate about what happened on camera — which is a much safer thing to be.',
  },
  {
    title: 'Over-lighting the gym',
    detail:
      'A ring light in a squat rack reads as a shoot. Natural gym light, or the light already in the room, is usually the thing that makes the footage feel like it belongs on the platform instead of inside a campaign.',
  },
  {
    title: 'Leaving the call to action generic',
    detail:
      '"Link in bio" does nothing for a brand that needs the video to work on a product page. The ask should match where the video will live — a save, a comment, a click, a code — and it should be said once, clearly, near the end.',
  },
];

const BRIEF_ITEMS = [
  {
    title: 'What the brief must specify',
    points: [
      'The product, the exact variant, and which moment of the routine it belongs to.',
      'The two or three things the brand needs said, in plain language rather than ad copy.',
      'The claims the brand has approved and can substantiate — and an explicit list of what must not be said.',
      'The mandatory disclosure and where it sits on screen.',
      'The shots that must exist: the mix, the sip, the fit in motion, the product going back in the bag.',
      'Deliverable count, aspect ratio, length guidance, usage rights and the deadline.',
      'When the product ships, since the filming date follows delivery and not the other way round.',
    ],
  },
  {
    title: 'What the brief should leave open',
    points: [
      'The opening line and the wording of the ask at the end.',
      'The setting — home, gym, outdoors — and the order the shots are filmed in.',
      'How the honest detail is phrased, because a real observation about fit or mixability cannot be written from an office.',
      'Whether the session is filmed in one take or across several, which changes how natural the footage looks.',
    ],
  },
];

const FAQS = [
  {
    q: 'Do fitness and wellness videos need a script?',
    a: 'They need facts and a shot list, not a script. What has to be decided before filming is which moments must exist — the mix, the sip, the fit in motion — and which claims are off limits. The words in between are better when they happen on the day, because a performed line competes badly with breathing and movement.',
  },
  {
    q: 'Can a creator say a supplement or product improved their health?',
    a: 'That is a question for the brand’s own legal or regulatory advisor, not something a creator should decide on set. The safe creative habit is to describe what happened on camera — how it mixed, how it tasted, how it fit into the routine — and to use only the brand’s approved wording where a claim is genuinely required.',
  },
  {
    q: 'Should the workout be filmed in a gym or at home?',
    a: 'Whichever setting the product is actually used in. Home footage reads as relatable and is easier to control; gym footage carries more proof that the product survives real use. The mistake is filming at home because it is easier when the product only makes sense mid-session.',
  },
  {
    q: 'How many variations should a brand order?',
    a: 'Enough to compare — usually two or three variations of the same product rather than one video covering three products. Change one thing between them, such as the hook or the format, so a difference in results can be attributed to something. A single video tells you whether that video worked, not whether the approach works.',
  },
];

export default function FitnessWellnessUgcVideoIdeas() {
  useSeo({
    title: 'Fitness and Wellness UGC Video Ideas That Show the Product',
    description: META_DESCRIPTION,
    canonicalUrl: 'https://clairegracemedia.com/blog/fitness-wellness-ugc-video-ideas',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Fitness and Wellness UGC Video Ideas That Actually Show the Product',
      description: META_DESCRIPTION,
      datePublished: '2026-12-10',
      dateModified: '2026-12-10',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      mainEntityOfPage: 'https://clairegracemedia.com/blog/fitness-wellness-ugc-video-ideas',
      url: 'https://clairegracemedia.com/blog/fitness-wellness-ugc-video-ideas',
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
                Fitness and Wellness UGC Video Ideas That Actually Show the Product
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>December 10, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                The fitness and wellness products that actually convert on camera are the ones shown
                being used inside a real routine — before a workout, mid-session, at recovery, at
                hydration — not lined up on a counter. A product on a counter is a packshot, and a
                packshot tells the viewer nothing they could not read on a product page. What makes an
                idea work is three things together: a reason to film it at all, one clear moment where
                the product is genuinely doing something, and a routine the viewer already recognises
                from their own day.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Why Fitness and Wellness Need Demonstration
                </h2>
                <p className="mb-4">
                  These are categories where the buyer&apos;s real question is never &quot;what is
                  it&quot; — it is &quot;will this actually fit into what I already do&quot;. That
                  question cannot be answered by a description, because everyone claims the same
                  things: convenient, effective, comfortable, easy to keep up. All of it is
                  unfalsifiable on a caption and all of it is background noise within two seconds of
                  scrolling.
                </p>
                <p className="mb-4">
                  A camera makes the claims checkable. A shaker that does not leak shows you it does
                  not leak. A leggings&apos; opacity shows in a squat. A powder dissolving cleanly is
                  visible in a glass. Fit, texture, mixability and movement are all physical
                  properties, and physical properties are exactly what a phone camera is good at
                  capturing.
                </p>
                <p>
                  The other half is positioning. A wellness product placed inside somebody&apos;s
                  actual morning does more persuasive work than three paragraphs about benefits,
                  because it demonstrates the one thing the buyer is really assessing: whether this
                  earns a slot in their day. That same logic drives the{' '}
                  <Link
                    to="/blog/food-beverage-ugc-video-ideas"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    food and beverage format guide
                  </Link>{' '}
                  for the same reason — buying on repeat is decided inside routines, not inside
                  descriptions.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Six Idea Groups, and When Each One Fits
                </h2>
                <p className="mb-4">
                  These are the groups I work in for fitness and wellness products. The order runs
                  roughly from most habitual to most considered, which is also roughly the order of
                  how easy each one is to get subtly wrong.
                </p>
                <div className="space-y-5">
                  {IDEA_GROUPS.map((item) => (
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
                  The before-and-after group needs one deliberate constraint. Keep the visible change
                  to something the camera can verify — a fit, a habit, a product emptied over a few
                  weeks — and never to weight, body composition, energy or sleep. That line is not
                  stylistic. Once the change being shown is a health outcome, the video has stopped
                  being a demonstration and become a claim that neither the creator nor the brand can
                  honestly stand behind.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Demo, Review or Narrated Lifestyle — Which One to Choose
                </h2>
                <p className="mb-4">
                  Most briefs blur these three together, and the blurring is where a lot of content
                  goes soft. They do different jobs, and they need different briefs.
                </p>
                <div className="space-y-4">
                  {FORMAT_TYPES.map((item) => (
                    <div
                      key={item.type}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.type}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  A useful rule of thumb: if the brand needs proof of the mechanism, order a demo. If
                  the brand needs to answer an objection, order a review. If the brand needs the
                  product to feel familiar rather than compelling, order narrated lifestyle. Asking one
                  video to do all three usually produces a video that does none of them — the same
                  trap that makes{' '}
                  <Link
                    to="/blog/how-to-create-ugc-content-that-converts"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC that converts
                  </Link>{' '}
                  harder to brief than it looks.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Script and Shoot It So It Feels Native
                </h2>
                <p className="mb-4">
                  The format is the strategy; the production is what decides whether it belongs in a
                  feed. Six habits do most of the work here, and they apply on both TikTok and
                  Instagram Reels, though the opening beat needs adapting for each.
                </p>
                <div className="space-y-4">
                  {CRAFT_NOTES.map((item) => (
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
                  I create vertical short-form video for TikTok and Instagram Reels, and I shoot and
                  edit every deliverable myself with no agency or middleman in between. In practice
                  that means a re-cut for a second placement is a conversation rather than a project,
                  and a note about how something looked on camera lands with the person who filmed it.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Mistakes That Make Fitness UGC Look Like an Ad
                </h2>
                <div className="space-y-4">
                  {MISTAKES.map((item) => (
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
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Brief Fitness and Wellness Content
                </h2>
                <p className="mb-4">
                  Almost every video that feels like an ad was not badly shot — it was badly briefed.
                  The brand supplied sentences instead of facts, and the creator performed them. The
                  split below keeps a video both accurate and watchable.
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
                  One more item belongs in every fitness and wellness brief, and it is often left out:
                  an explicit list of claims that must not be made. Recovery, energy, sleep, immunity
                  and body composition are all regulated territory in most markets. Getting that list in
                  writing before the shoot protects the creator from being asked for something on the
                  day, and protects the brand from a deliverable it cannot legally run.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What to Look for in a Fitness or Wellness Creator
                </h2>
                <p className="mb-4">
                  Fitness and wellness sit alongside beauty, clean-ingredient food, fashion and
                  lifestyle in the work I do, and the overlap between them is where most of it lives —
                  a morning routine is a wellness video and a lifestyle video at once. My own content
                  focuses on those niches, and I have worked with brands including Clean Simple Eats,
                  SkinnyPop Popcorn, Garnier SkinActive and L&apos;Or&eacute;al Paris.
                </p>
                <p className="mb-4">
                  Three things are worth checking before you choose anyone, though. They are the same
                  three every time:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Is the product actually being used in the portfolio, or is it mostly a face talking with the pack appearing twice? If you cannot see a demonstration, you have not seen whether the creator can make one.',
                    'Does the footage look like it belongs on the platform, or like a commercial cut down to size? Real light, real room sound and normal pacing are the tells.',
                    'Has the creator worked inside a routine before? A video that shows a product in a day is doing a different, harder job than a video that shows a product on a table, and not every portfolio proves the first one.',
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
                  If your product sits closer to skincare or to food, those guides cover the format
                  logic for each — the{' '}
                  <Link
                    to="/blog/skincare-ugc-video-ideas"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    skincare UGC video ideas
                  </Link>{' '}
                  and the food and beverage guide linked above. The{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    services section
                  </Link>{' '}
                  lists exactly what I deliver for each.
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
                Planning a fitness or wellness campaign and not sure which format to start with?
                I&apos;m currently accepting collaborations and usually respond within 24 to 48 hours
                — email{' '}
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