import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useSeo } from '@/hooks/useSeo';

const META_DESCRIPTION =
  'No - UGC is bought as content, not reach. What brands actually look for, where an audience does help, and how to start with zero followers.';

const JUDGED_ON = [
  {
    title: 'Is the product clear in frame?',
    detail:
      'A brand needs to see what it is buying. If the bottle is blurred, half off-screen or only appears for a second at the end, the footage cannot be cut into an ad. This is the first thing that gets checked and the cheapest thing to fix — hold the product still, get it lit, show the label.',
  },
  {
    title: 'Does it sound like a person?',
    detail:
      'Scripted read-throughs are audible. So are sentences nobody says out loud, like "elevate your routine with this innovative formula." A creator who can talk about a product the way they would tell a friend is worth more than one with a bigger profile.',
  },
  {
    title: 'Can they follow a brief without flattening it?',
    detail:
      'Brands send requirements, not scripts — talking points, must-mention features, sometimes a hook they want tested. The skill is hitting every requirement while still sounding like yourself. Creators who either ignore the brief or read it aloud both fail, in opposite directions.',
  },
  {
    title: 'Do deliverables arrive on time and complete?',
    detail:
      'A missed date costs a brand its launch, and that is remembered far longer than a good video. Reliable turnaround is the least glamorous quality a creator can have and one of the most decisive in getting rehired.',
  },
  {
    title: 'Is the audio, light and framing clean enough to cut?',
    detail:
      'Not cinematic — usable. Voice audible over room noise, face lit without a window blowing out half the frame, vertical 9:16 with room around the subject for captions and interface elements. Most phones already do this if the creator has practiced it.',
  },
];

const MISTAKES = [
  {
    title: 'Leading a pitch with a follower count',
    detail:
      'It answers a question the brand did not ask, and it tells them what you think the job is about. Lead with the work and the format instead — the videos do the persuading.',
  },
  {
    title: 'Sending a personal account instead of a portfolio',
    detail:
      'A link to your own TikTok shows a mix of everything you post, in whatever order the algorithm chose. A brand has to hunt for the two videos relevant to them. A short portfolio with the right three videos removes that work entirely.',
  },
  {
    title: 'Promising deliverables before agreeing usage terms',
    detail:
      'Saying yes to "three videos by Friday" before anyone has asked how the content will be used leaves the most valuable part of the deal unspoken. Scope first, then the schedule.',
  },
  {
    title: 'Treating a low count as something to apologise for',
    detail:
      'An apology invites the brand to see it as a problem. UGC is content, and content does not need an audience — saying that plainly, once, is usually the end of the subject.',
  },
];

const FAQS = [
  {
    q: 'Do brands pay UGC creators who have no following?',
    a: 'Yes. A brand is paying for the videos and the rights to use them, so the price follows the deliverables and the usage scope rather than the follower count. A content-only brief on a small account is a normal, paid arrangement.',
  },
  {
    q: 'Do you need a professional camera?',
    a: 'No. Phone-shot vertical video is the format brands are buying, because that is what the feed looks like. If you want a starting point on gear, the guide to what equipment you actually need covers the short version without a shopping list.',
  },
  {
    q: 'Will brands ask for my follower count?',
    a: 'Sometimes — usually because they are weighing whether they also want to run the content as paid ads from your handle, which is a separate ask from a content-only brief and does need a real profile. Answer honestly and find out which one they mean before you assume it rules you out.',
  },
];

export default function DoYouNeedAFollowingToBeAUgcCreator() {
  useSeo({
    title: 'Do You Need a Following to Be a UGC Creator?',
    description: META_DESCRIPTION,
    canonicalUrl: 'https://clairegracemedia.com/blog/do-you-need-a-following-to-be-a-ugc-creator',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Do You Need a Following to Be a UGC Creator?',
      description: META_DESCRIPTION,
      datePublished: '2026-11-26',
      dateModified: '2026-11-26',
      author: {
        '@type': 'Person',
        name: 'Claire Coakley',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Claire Grace Media',
      },
      mainEntityOfPage:
        'https://clairegracemedia.com/blog/do-you-need-a-following-to-be-a-ugc-creator',
      url: 'https://clairegracemedia.com/blog/do-you-need-a-following-to-be-a-ugc-creator',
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
              <span className="section-label">Blog &middot; Getting Started</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.15] mt-2 mb-4 text-foreground-950">
                Do You Need a Following to Be a UGC Creator?
              </h1>
              <div className="flex items-center gap-3 text-sm text-foreground-500">
                <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-background-50 font-display text-xs font-bold">
                  C
                </div>
                <span className="font-medium text-foreground-700">Claire Coakley</span>
                <span className="text-foreground-300">&middot;</span>
                <span>November 26, 2026</span>
              </div>
            </header>

            <div className="space-y-10 text-base md:text-lg leading-relaxed text-foreground-700">
              <p>
                No. UGC is bought as a content asset, not as reach. A brand licenses the video to
                run on its own accounts and in its ads, so what it needs is footage that looks native
                to the platform and makes the product look worth buying — not a creator with an
                audience. An audience is what influencer marketing buys, and those are two different
                arrangements. Mixing them up is the most common reason beginners decide they cannot
                start.
              </p>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  UGC and Influencer Marketing Are Not the Same Job
                </h2>
                <p className="mb-4">
                  UGC is content made to be used <em>by</em> the brand. It goes on the brand&apos;s
                  feed, on a product page, or behind a media spend. The creator&apos;s job ends when
                  the files are delivered and approved.
                </p>
                <p className="mb-4">
                  Influencer work is distribution <em>through</em> someone else&apos;s audience. The
                  value is that real people see it because they follow the person posting it. That is
                  the one that needs followers — it is the entire product.
                </p>
                <p className="mb-4">
                  So when someone says &ldquo;you need a following to do UGC,&rdquo; they are usually
                  describing influencer marketing with a different word attached. It is an easy
                  mistake to make, because both jobs involve a person holding a product on camera and
                  both are often booked by the same brand team.
                </p>
                <p>
                  The{' '}
                  <Link
                    to="/blog/ugc-vs-influencer-marketing"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    comparison of UGC and influencer marketing
                  </Link>{' '}
                  goes through the cost, trust and ownership differences in more detail. For this
                  question the short version is enough: only one of the two is selling an audience,
                  and it is not the one you are asking about.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What Brands Actually Judge a UGC Creator On
                </h2>
                <p className="mb-4">
                  When a brand reviews a creator, it is not usually asking &ldquo;how many people
                  will see this.&rdquo; It is asking whether the footage will work. Five things come
                  up again and again.
                </p>
                <div className="space-y-4">
                  {JUDGED_ON.map((item) => (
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
                  Notice that four of those five can be demonstrated in a single sample video, and
                  the fifth is a matter of showing up when you said you would. None of them can be
                  demonstrated by a follower count.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Where an Audience Does Help
                </h2>
                <p className="mb-4">
                  It would be dishonest to say it never matters. There are two situations where it
                  does.
                </p>
                <p className="mb-4">
                  The first is social proof at the point of choice. If a brand is deciding between two
                  creators with comparable portfolios and comparable quotes, an account with real
                  activity behind it is a small tiebreaker. Not a qualification — a tiebreaker.
                </p>
                <p className="mb-4">
                  The second is whitelisting, or running paid ads from the creator&apos;s own handle.
                  That borrows the creator&apos;s profile and identity, so it needs an account that
                  looks like a real person someone might follow. It is a different ask from
                  content-only UGC, priced differently, and it is usually raised after the first
                  project rather than instead of it.
                </p>
                <p>
                  Frame it as one variable among several. A brand that only wanted organic content
                  will not care. A brand that wants partnership ads will ask directly, and the honest
                  answer is more useful than a rehearsed one.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What You Need Instead of Followers
                </h2>
                <p className="mb-4">
                  Three things, and they take an afternoon rather than a year.
                </p>
                <p className="mb-4">
                  <strong>A portfolio of three to five spec videos</strong> that show one clear niche
                  and one clear format. Three beauty demos will land better than one beauty, one food
                  and one fitness clip, because a brand wants to see that you can do <em>their</em>{' '}
                  kind of video repeatedly. The{' '}
                  <Link
                    to="/blog/how-to-build-a-ugc-portfolio"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to building a UGC portfolio
                  </Link>{' '}
                  covers how to make those samples without any paid work behind you.
                </p>
                <p className="mb-4">
                  <strong>A clear rate and deliverable list.</strong> One video, or three, at what
                  length, vertical, edited, with captions — and what organic usage includes. Numbers
                  in a message, not a negotiation in five parts. The{' '}
                  <Link
                    to="/blog/how-much-to-charge-for-ugc"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    introduction to UGC pricing
                  </Link>{' '}
                  explains which factors move that number.
                </p>
                <p>
                  <strong>A reliable turnaround.</strong> Say how many days you need to film and
                  deliver, then hit it. A creator who says five days and delivers in five days gets
                  rehired over one who says three and delivers in six.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  How to Start From Zero
                </h2>
                <p className="mb-4">
                  Pick two niches you genuinely use products in — not the ones that seem most
                  lucrative, the ones where you already have opinions. That matters more than it
                  sounds, because authentic commentary is the skill being sold and it is very hard to
                  fake on camera for a category you do not care about.
                </p>
                <p className="mb-4">
                  Then make three spec videos for brands you would actually pitch. Choose real
                  products you already own, film them the way that brand would want them filmed, and
                  keep them somewhere a brand can watch all three in a row — a simple one-page
                  portfolio rather than a scroll through your personal account.
                </p>
                <p>
                  Then pitch with the work instead of a number. Something like: &ldquo;I made a demo
                  for your [product] in this style — here are two more in the same format. I can
                  deliver three vertical videos with organic usage in [timeframe].&rdquo; That email
                  contains everything a brand needs to say yes or no, and nothing that invites a
                  conversation about audience size.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  Mistakes That Make Beginners Look Like They Need a Following
                </h2>
                <p className="mb-4">
                  Most of the damage here is self-inflicted, and it happens in the first message.
                </p>
                <div className="space-y-4">
                  {MISTAKES.map((item) => (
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
                  There is a version of this list for the brand side too — briefs that assume reach,
                  or a rate conversation that starts with &ldquo;what do you normally charge for your
                  following.&rdquo; Asking which one they are buying, content or distribution, clears
                  it up in one line.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  What a Real UGC Brief Looks Like From the Creator&apos;s Side
                </h2>
                <p className="mb-4">
                  The reason this question keeps coming up is that UGC briefs and influencer briefs
                  look similar on the surface. The difference is what is being asked for.
                </p>
                <p className="mb-4">
                  A UGC brief specifies deliverables — how many videos, at what length, in what aspect
                  ratio. It names the format, the hook requirements, the must-mention points, and any
                  shot the brand needs. Then it covers usage: how long the content may run, on which
                  channels, and whether exclusivity applies.
                </p>
                <p className="mb-4">
                  Nothing in that list asks how many people will see the video organically. The
                  performance the brand is buying is the creative, and the media plan that follows is
                  the brand&apos;s problem to solve with budget rather than with your account.
                </p>
                <p>
                  The{' '}
                  <Link
                    to="/blog/how-to-brief-ugc-creator-2026"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    guide to briefing a UGC creator
                  </Link>{' '}
                  covers what belongs in that document, and the guide to{' '}
                  <Link
                    to="/blog/ugc-usage-rights-and-contracts"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    UGC usage rights
                  </Link>{' '}
                  covers the part that decides what the content is actually worth.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground-950">
                  A Note From the Creator Side
                </h2>
                <p className="mb-4">
                  I&apos;m Claire Coakley, a fashion, lifestyle and wellness content creator based in
                  Maryland. I
                  work across beauty and skincare, wellness, clean-ingredient food, fitness and
                  everyday products, making vertical short-form video for TikTok and Instagram Reels
                  — organic videos, product demos and reviews, and narrated lifestyle content like
                  routines and get-ready-with-me.
                </p>
                <p>
                  I shoot and edit every deliverable myself, with no agency in between, and my
                  portfolio includes work with Clean Simple Eats, SkinnyPop Popcorn, Garnier
                  SkinActive and L&apos;Or&eacute;al Paris. If you are a brand weighing up a first UGC
                  collaboration, the{' '}
                  <Link
                    to="/#services"
                    className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                  >
                    services
                  </Link>{' '}
                  page shows the formats, and the contact form is the fastest way to start.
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
                    <p className="text-sm leading-relaxed text-foreground-600">
                      {faq.q === 'Do you need a professional camera?' ? (
                        <>
                          No. Phone-shot vertical video is the format brands are buying, because that
                          is what the feed looks like. If you want a starting point on gear, the{' '}
                          <Link
                            to="/blog/what-equipment-do-you-need-for-ugc-content"
                            className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                          >
                            guide to the equipment you actually need
                          </Link>{' '}
                          covers the short version without a shopping list.
                        </>
                      ) : (
                        faq.a
                      )}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-foreground-500">
                More questions are answered on the{' '}
                <Link
                  to="/faq"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  FAQ page
                </Link>
                , and every guide lives on the{' '}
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
                Thinking about a first UGC collaboration and not sure what to send over? Email{' '}
                <a
                  href="mailto:clairegrace.ugc@gmail.com"
                  className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
                >
                  clairegrace.ugc@gmail.com
                </a>{' '}
                with the product and the formats you have in mind — I usually reply within 24 to 48
                hours.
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