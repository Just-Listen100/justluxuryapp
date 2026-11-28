import {useEffect, useRef, useState} from 'react';
import {ArrowRight, CloudOff, KeyRound, WifiOff} from 'lucide-react';
import {ConsultationCTA} from '../components/ConsultationCTA';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {Link} from '../components/RouterContext';

export function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const videoSrc = isMobile ? '/video/hero-phone.mp4' : '/video/hero.mp4';

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    el.play().catch(() => {});
  }, [videoSrc]);

  return (
    <main>
      <section id="top" className="relative flex min-h-svh items-end overflow-hidden bg-background">
        {!videoFailed ? (
          <video
            ref={videoRef}
            key={videoSrc}
            src={videoSrc}
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero-banner.webp"
            aria-hidden="true"
            onCanPlay={() => {
              const el = videoRef.current;
              if (el && el.paused) {
                el.muted = true;
                el.play().catch(() => {});
              }
            }}
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <ImageWithFallback
            src="/images/hero-poster.jpg"
            alt="A black Range Rover parked at a modern concrete coastal estate at dusk"
            className="absolute inset-0 size-full object-cover"
          />
        )}
        <span className="sr-only">
          A black luxury SUV drives smoothly along a twilight road with illuminated headlights,
          arrives at a cantilevered concrete coastal estate overlooking calm water, and connects to
          precision local security hardware on a dark stone terrace.
        </span>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/35 to-background/10" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10 lg:pb-28">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-brass">
            Private security &amp; automation
          </p>
          <h1 className="max-w-3xl text-balance font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-8xl">
            Systems that never <em className="text-brass">call home.</em>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
            Custom home security and automation that runs on your own hardware, offline by default.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-brass px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Request a private consultation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/systems"
              className="inline-flex items-center whitespace-nowrap px-2 py-3.5 text-sm text-foreground/80 underline-offset-8 hover:text-foreground hover:underline"
            >
              Explore our systems
            </Link>
          </div>
        </div>
      </section>

      <section id="exposure" className="scroll-mt-16 py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <ImageWithFallback
              src="/images/exposure.jpg"
              alt="A modern living room with a smart lock, dome camera, voice assistant and a car parked outside, each a connected device"
              className="aspect-[2/3] w-full rounded-sm object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
              <span className="font-mono tabular-nums text-muted-foreground">01</span>
              <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
              The exposure
            </p>
            <h2 className="text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              The smartest spaces leak the most
            </h2>
            <p className="mt-8 text-pretty text-lg leading-relaxed text-foreground/85">
              A modern automated space is a fleet of small computers, and almost every one of them
              is designed to send your life somewhere else.
            </p>
            <div className="mt-6 flex flex-col gap-5 text-pretty leading-relaxed text-muted-foreground">
              <p>
                Cameras stream footage to a company&apos;s cloud. Locks keep their codes on other
                people&apos;s servers. Voice assistants record first and ask questions later. Cars
                report every mile they drive, while thermostats and televisions quietly log the
                patterns of daily life. Each device is convenient on its own, and each one adds
                another route out of your home.
              </p>
              <p>
                For most households that is an inconvenience. For an executive or public figure it
                becomes a map: when you are home, when you travel, who visits, and where the safe
                is. The more connected the space, the larger the surface an attacker gets for free,
                and very little of that surface is visible to the people living inside it.
              </p>
            </div>
            <blockquote className="mt-10 border-y border-border py-6 font-serif text-2xl italic leading-snug text-foreground">
              When you are home, when you travel, who visits, and where the safe is.
            </blockquote>
          </div>
        </div>
      </section>

      <section id="promises" className="scroll-mt-16 border-y border-border bg-card py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
                <span className="font-mono tabular-nums text-muted-foreground">02</span>
                <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
                Our promises
              </p>
              <h2 className="text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Three promises no cloud vendor can make
              </h2>
            </div>
            <p className="text-pretty leading-relaxed text-muted-foreground lg:col-span-5">
              Most connected systems depend on a company&apos;s servers to function. Ours are built
              the other way around: your hardware, your keys, and nothing that needs to phone home
              to work.
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-border md:grid-cols-3">
            <article className="flex flex-col gap-6 bg-card p-8 lg:p-10">
              <CloudOff className="size-6 text-brass" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="font-serif text-3xl">Nothing calls home</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                There is no backend to breach because there is no backend. No vendor holds your
                footage, your codes, or your routines, because no vendor ever receives them.
              </p>
            </article>
            <article className="flex flex-col gap-6 bg-card p-8 lg:p-10">
              <WifiOff className="size-6 text-brass" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="font-serif text-3xl">Offline by default</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                Cut the internet line and nothing stops working. Connectivity is treated as optional,
                so the most common path into a modern home leads to nothing worth stealing. Alarm
                systems that work without internet are the baseline, not an add-on.
              </p>
            </article>
            <article className="flex flex-col gap-6 bg-card p-8 lg:p-10">
              <KeyRound className="size-6 text-brass" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="font-serif text-3xl">Encrypted end to end</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                Everything the system records or stores is encrypted by default. The only keys that
                can read your data are inside your space, not ours. Yours.
              </p>
            </article>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <ImageWithFallback
              src="/images/about-intro.jpg"
              alt="A matte black local server and dome camera on a marble counter in a home overlooking the sea"
              className="aspect-[3/2] w-full rounded-sm object-cover"
              loading="lazy"
            />
            <ImageWithFallback
              src="/images/quiet-protection.jpg"
              alt="A discreet camera mounted beside the entrance of a modern home at dusk"
              className="aspect-[3/2] w-full rounded-sm object-cover object-[center_30%]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-16 border-t border-border py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
            <span className="font-mono tabular-nums text-muted-foreground">03</span>
            <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
            Process
          </p>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              From first conversation to <em className="text-brass">a system you own</em>
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground lg:pt-4">
              Every build follows the same four steps. It starts with a quiet conversation about
              your space and ends with a system that runs on hardware you own, with nothing left
              reporting to us. Each system is designed for one property only, and ownership
              transfers to you at handover.
            </p>
          </div>

          <ol className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex flex-col gap-4 bg-background p-8">
              <span className="font-serif text-5xl tabular-nums text-brass">1</span>
              <h3 className="font-serif text-2xl">Private consultation</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                We map what is connected today, what is listening, and what leaves the property.
              </p>
              <Link
                href="/consultation"
                className="mt-auto pt-2 text-sm text-brass underline-offset-4 hover:underline"
              >
                See how the consultation works
              </Link>
            </li>
            <li className="flex flex-col gap-4 bg-background p-8">
              <span className="font-serif text-5xl tabular-nums text-brass">2</span>
              <h3 className="font-serif text-2xl">Designed for your space only</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                The system is drawn around your property, your routines, and your threats. Nothing
                is off the shelf, and nothing is shared with another client.
              </p>
            </li>
            <li className="flex flex-col gap-4 bg-background p-8">
              <span className="font-serif text-5xl tabular-nums text-brass">3</span>
              <h3 className="font-serif text-2xl">Deployed on your hardware</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                We build and harden the system, test it the way an attacker would, and prove it runs
                with the internet cut.
              </p>
              <Link
                href="/systems"
                className="mt-auto pt-2 text-sm text-brass underline-offset-4 hover:underline"
              >
                Explore what every system includes
              </Link>
            </li>
            <li className="flex flex-col gap-4 bg-background p-8">
              <span className="font-serif text-5xl tabular-nums text-brass">4</span>
              <h3 className="font-serif text-2xl">Handover: you own it</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                The system is yours outright, with no monthly bill, no subscription, and no contract
                to escape.
              </p>
              <Link
                href="/pricing"
                className="mt-auto pt-2 text-sm text-brass underline-offset-4 hover:underline"
              >
                Read how pricing works
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <section id="built-for" className="scroll-mt-16 border-t border-border bg-card py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
              <span className="font-mono tabular-nums text-muted-foreground">04</span>
              <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
              Who it&apos;s for
            </p>
            <h2 className="text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Built for people whose data would be worth something
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              If your calendar, your movements, or the contents of your office would be worth money
              or leverage to a stranger, this was built with you in mind.
            </p>
          </div>

          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <li className="group flex flex-col">
              <Link href="/offices" className="flex flex-col">
                <div className="overflow-hidden rounded-sm">
                  <ImageWithFallback
                    src="/images/office.jpg"
                    alt="A dark executive office with a discreet ceiling camera and wall-mounted access panel"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl">Executives</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Your calendar and movements are valuable to other people, and they should stay
                  that way.
                </p>
              </Link>
            </li>
            <li className="group flex flex-col">
              <Link href="/systems" className="flex flex-col">
                <div className="overflow-hidden rounded-sm">
                  <ImageWithFallback
                    src="/images/entry.jpg"
                    alt="A brass-trimmed door viewer and lever handle on a dark front door"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl">Public figures</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  A leak is not an option, so nothing about your home or routine sits on someone
                  else&apos;s server.
                </p>
              </Link>
            </li>
            <li className="group flex flex-col">
              <Link href="/fleet" className="flex flex-col">
                <div className="overflow-hidden rounded-sm">
                  <ImageWithFallback
                    src="/images/fleet.jpg"
                    alt="A black SUV driving a coastal mountain road at dusk"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl">Businesses and fleet owners</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Your offices and vehicles hold your livelihood, and they should run on hardware you
                  own.
                </p>
              </Link>
            </li>
            <li className="group flex flex-col">
              <Link href="/systems" className="flex flex-col">
                <div className="overflow-hidden rounded-sm">
                  <ImageWithFallback
                    src="/images/systems.jpg"
                    alt="A home interior with a camera and control keypad, looking out to a lit garden at sunset"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl">Families</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Real security without renting your privacy from a subscription company every month.
                </p>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <ConsultationCTA />
    </main>
  );
}
