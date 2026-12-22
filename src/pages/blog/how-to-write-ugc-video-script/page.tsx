import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'A practical UGC script structure that still sounds like a real person — hook, demo, proof and CTA — plus the mistakes that make creator videos feel like ads.';

const BEATS = [
  {
    beat: 'The hook',
    does: 'Gives a stranger a reason to keep watching in the first seconds.',
    write: 'One sentence. A problem, a question, or a surprisingly specific claim. Not the brand name.',
  },
  {
    beat: 'Context',
    does: 'Establishes who is talking and why this matters to them.',
    write: 'Something true and small. "My skin hates winter" does more work than a brand history.',
  },
  {
    beat: 'Product introduction',
    does: 'Answers "what is this?" only after the viewer cares about the answer.',
    write: 'Say the name once, plainly. Let the object be on screen while you say it.',
  },
  {
    beat: 'Demo or proof',
    does: 'Shows the product doing its job. This is the part that cannot be faked.',
    write: 'Give the demo more room than the talking. Hands on the product, not on the camera.',
  },
  {
    beat: 'Honest detail',
    does: 'Separates content from an ad. One real caveat or specific observation.',
    write: 'A texture, a smell, how long it took, who it is not for. Never invent one.',
  },
  {
    beat: 'Call to action',
    does: 'Tells the viewer the single next step you actually want.',
    write: 'One ask, matched to the platform. Link in bio, save this, comment a word — pick one.',
  },
];

const FORMATS = [
  {
    title: 'Unboxing and first impression',
    handoff: 'Hook is the box arriving. Context is why you ordered it.',
    middle: 'Product introduction is the reveal. Proof is your real reaction as you open it — first look, first touch, first smell.',
    close:
      'Honest detail lives here naturally: what surprised you, what the packaging is like. My Clean Simple Eats unboxing follows exactly this — reveal, first impression, honest reaction.',
  },
  {
    title: 'Tutorial',
    handoff: 'Hook is the outcome, shown before the steps.',
    middle: 'Proof is the steps themselves. Show the method in order, one action per shot.',
    close:
      'The CTA is usually "save this for later," because tutorials get saved more than clicked. My L’Oréal Paris Telescopic Mascara tutorial uses a before-and-after to close the loop.',
  },
  {
    title: 'Skincare demo',
    handoff: 'Hook is the skin concern, not the bottle.',
    middle: 'Proof is texture and application — how much you use, how it spreads, how it absorbs.',
    close:
      'Honest detail is essential here. Stick to the claims your brand has approved, and say the routine step honestly. My Garnier SkinActive micellar water demo is built around the application, not a list of ingredients.',
  },
  {
    title: 'GRWM',
    handoff: 'Hook is a moment, not a product.',
    middle: 'The product appears as part of a routine. Proof is it fitting into the order of things.',
    close:
      'The CTA should feel like an aside, not a hard stop. "Everything I used is linked" fits the format; "buy now" breaks it.',
  },
  {
    title: 'Voiceover lifestyle',
    handoff: 'Hook is the first line of narration over a strong opening shot.',
    middle: 'Proof is the footage doing the work while the voice explains. Script for rhythm, not for detail.',
    close:
      'Cut the voiceover where the visual already says it. Silence is fine. That is what makes a day-in-the-life or morning routine feel real.',
  },
];

const MISTAKES = [
  {
    title: 'Opening with the brand name',
    detail:
      'Nobody scrolls for a brand name. Open with the viewer’s problem or a specific claim, then name the product once they have a reason to care.',
  },
  {
    title: 'Listing features instead of showing them',
    detail:
      'A spoken list of benefits sounds like a label read aloud. One visible demonstration beats four mentioned features, because the viewer can verify a demo and cannot verify a claim.',
  },
  {
    title: 'Over-scripting',
    detail:
      'Word-for-word scripts make people perform instead of talk. Write the beats, then say them in your own words on camera. If you would not say the sentence to a friend, cut it.',
  },
  {
    title: 'Fake enthusiasm',
    detail:
      'Viewers recognise performed excitement instantly, and it costs you the credibility the whole video is built on. Warmth is fine. Exclamation marks in the mouth are not.',
  },
  {
    title: 'A CTA that does not match the platform',
    detail:
      '"Click the link below" does nothing on TikTok. A bio link, a save prompt or a comment prompt each produce different behaviour — choose the one the platform actually supports.',
  },
  {
    title: 'Claims you cannot support',
    detail:
      'Never write a claim the creator cannot stand behind or the brand has not approved, especially on wellness and clean-food products. Follow the brand’s approved language, and leave medical and health claims out of the script entirely.',
  },
];

const FAQS = [
  {
    q: 'Should a brand write the script or the creator?',
    a: 'The brand should own the facts and the must-say points; the creator should own the wording. A brief that supplies approved claims, the product name and the one thing the video must communicate, then leaves the phrasing open, produces content that sounds like a person. A brief that supplies the sentences produces content that sounds like a committee.',
  },
  {
    q: 'How long should the script be?',
    a: 'Short enough that every line earns its place. Rather than counting words, write the six beats and see how long they honestly take. If the demo needs more room, take the words out of the intro instead of talking faster — pace is the first thing that makes short-form feel like an ad.',
  },
  {
    q: 'Do I need a hook written out word for word?',
    a: 'The hook is the one beat worth writing precisely, because it is the beat you cannot improvise after the fact. Write two or three versions, say them out loud, and keep the one that sounds like something you would actually open a conversation with.',
  },
  {
    q: 'What if the brand’s talking points do not fit the video?',
    a: 'Say so before shooting, not after. One point delivered convincingly is worth more than five crammed in — and the format decides which one lands. An unboxing can carry a first-impression point; a sixty-second routine cannot carry five benefit statements without turning into a voiceover ad.',
  },
];

export default function HowToWriteUgcVideoScript() {
  useSeo({
    title: 'How to Write a UGC Video Script That Sounds Natural',
    description: META_DESCRIPTION,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How to Write a UGC Video Script That Sounds Natural',
      description: META_DESCRIPTION,
      datePublished: '2026-11-04',
      dateModified: '2026-11-04',
      author: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      mainEntityOfPage: 'https://clairegracemedia.com/blog/how-to-write-ugc-video-script',
      url: 'https://clairegracemedia.com/blog/how-to-write-ugc-video-script',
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
              <span className="section-label">Blog &middot; Scriptwriting</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                How to Write a UGC Video Script That Sounds Natural
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Grace Media</span>
                <span className="text-foreground-300">&middot;</span>
                <span>November 4, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                Write talking points for someone to say out loud, not a commercial script for
                someone to read. Six beats carry almost every UGC video that works: a specific hook
                in the first seconds, the context or problem, the product introduced only once the
                viewer has a reason to care, a demo that shows the product doing its job, one honest
                detail, and a single clear next step. Everything else in this article is about
                protecting those beats from sounding like an ad — because the structure is easy, and
                the delivery is what gets ruined.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  The Structure, Beat by Beat
                </h2>
                <p className="mb-4">
                  Think in beats rather than seconds. A hard second count pushes you to rush the demo
                  to hit the mark, and a rushed demo is the fastest way to make good footage look
                  fake. Each beat has one job; if a line is not doing that job, it belongs in a
                  different video.
                </p>
                <div className="space-y-4">
                  {BEATS.map((item) => (
                    <div
                      key={item.beat}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.beat}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">{item.does}</p>
                      <p className="text-sm leading-relaxed text-primary-700">
                        <span className="font-semibold">How to write it: </span>
                        {item.write}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  Two beats get cut most often and should not be. The honest detail is what makes a
                  video feel observed rather than performed — it is the line viewers quote in the
                  comments. And the demo is the only beat a viewer can check for themselves, which
                  makes it worth more screen time than any claim about the product.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Writing for the Ear, Not the Page
                </h2>
                <p className="mb-4">
                  A sentence that reads well on a page often collapses in the mouth. Every line of a
                  UGC script has to survive being said once, at speed, with your face in the frame.
                  Four habits do most of the work:
                </p>
                <ul className="space-y-3 pl-1">
                  {[
                    'Short sentences, and contractions. “It’s” and “I’ve” are how people talk; the full forms sound like a voiceover artist reading a document.',
                    'One idea per line. If a line has two clauses joined by "and", it is two lines.',
                    'Say it out loud while you write. Any phrase you stumble over on the first read will not survive the tenth take.',
                    'Leave the pauses in. A half-second of silence before a reveal does more than a rising tone of voice.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-6 h-6 mt-1 flex-shrink-0 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                        <i className="ri-check-line" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  Then cut the ad copy. Any line that could appear on a product page — "formulated to
                  deliver visible results," "designed with your lifestyle in mind" — is a line that
                  will make the video feel sponsored even if it is not. Replace it with what you
                  actually noticed.
                </p>
                <p className="mt-4">
                  This is why I do not write word-for-word scripts. I write the beats, note the
                  approved claims, and say the rest in my own words on camera. Every video on this
                  site is shot and edited by me with no agency or middleman, which makes that
                  approach practical — there is no one down the line expecting a matching script.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Adapting the Structure to the Format
                </h2>
                <p className="mb-4">
                  The six beats stay, but their weight shifts by format. An unboxing carries its
                  proof in the first fifteen seconds; a voiceover lifestyle video can hold a reveal
                  much longer because the footage is doing the entertaining. Here is how the beats
                  redistribute across the formats I actually deliver, using my own portfolio pieces
                  as the examples.
                </p>
                <div className="space-y-4">
                  {FORMATS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl p-5 border border-background-200/70 bg-background-50"
                    >
                      <h3 className="font-display text-lg font-bold text-foreground-950 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">
                        {item.handoff}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground-600 mb-2">
                        {item.middle}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground-600">{item.close}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4">
                  One more format worth naming: the natural product feature, where the product is
                  simply present in a lifestyle scene rather than demonstrated. The script there is
                  almost entirely context and honest detail, with the product as one element in the
                  shot — which is how my SkinnyPop Popcorn piece works. A product that belongs in the
                  scene does not need a demonstration to be believable.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What the Brief Should Cover — and What It Should Leave Open
                </h2>
                <p className="mb-4">
                  Most scripts that sound like ads do not have a writing problem. They have a brief
                  problem: the brand wrote the sentences and asked the creator to perform them.
                </p>
                <p className="mb-4">
                  <strong className="text-foreground-950">Cover these:</strong> the product name and
                  how to say it, the approved claims, the one thing the video must communicate, any
                  mandatory disclosure, the platform and aspect ratio, and the deliverable count.
                  These are facts and constraints.
                </p>
                <p className="mb-4">
                  <strong className="text-foreground-950">Leave these open:</strong> the exact
                  opening line, the order of the demo, the setting, what the creator wears, and the
                  wording of the call to action. These are the creator&apos;s craft, and filling them
                  in from a brand office is the single most reliable way to flatten a video.
                </p>
                <p>
                  If you are writing briefs for the first time, the{' '}
                  <Link
                    to="/blog/how-to-brief-ugc-creator-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to briefing a UGC creator
                  </Link>{' '}
                  covers the full structure, including the red flags that signal a brief is too
                  vague.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Common Mistakes
                </h2>
                <p className="mb-4">
                  All six of these are script-level mistakes. Nothing about lighting or editing will
                  fix them after the fact.
                </p>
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
                  Test Hooks, Then Change One Thing
                </h2>
                <p className="mb-4">
                  The hook is the only part of a script that is genuinely worth writing in multiples.
                  Shoot two or three openings for the same video — same demo, same close, different
                  first line — and you learn which entry point earns attention without destroying the
                  rest of the footage.
                </p>
                <p className="mb-4">
                  What you should not do is change the hook, the length and the call to action in the
                  same round. That tells you something improved, not what to repeat. Hold everything
                  else steady, change one variable, and read the result against your own past posts
                  rather than a number from someone else&apos;s account.
                </p>
                <p>
                  I will not promise a specific result from a hook variation — nobody honestly can,
                  because it depends on the audience, the placement and the day. What a clean test
                  gives you is a decision you can defend. The{' '}
                  <Link
                    to="/blog/measure-ugc-performance"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to measuring UGC performance
                  </Link>{' '}
                  walks through which metric matches which goal, and the{' '}
                  <Link
                    to="/blog/how-to-create-ugc-content-that-converts"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to creating UGC that converts
                  </Link>{' '}
                  goes deeper on hooks and calls to action specifically.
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
                Need a video that sounds like a person rather than a script? I&apos;m currently
                accepting collaborations and usually respond within 24 to 48 hours — email{' '}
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