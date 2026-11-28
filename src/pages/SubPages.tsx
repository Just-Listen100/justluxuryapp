import {ArrowUpRight, CheckCircle2, Mail, MapPin, Plus} from 'lucide-react';
import React, {useState} from 'react';
import {ConsultationCTA} from '../components/ConsultationCTA';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {Link} from '../components/RouterContext';

interface SubHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  image: string;
  imageAlt: string;
}

function SubHero({eyebrow, title, description, image, imageAlt}: SubHeroProps) {
  return (
    <section className="relative flex min-h-[72svh] items-end overflow-hidden">
      <ImageWithFallback
        src={image}
        alt={imageAlt}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/85 via-background/30 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10 lg:pb-24">
        <p className="mb-6 text-xs uppercase tracking-[0.35em] text-brass">{eyebrow}</p>
        <h1 className="max-w-3xl text-balance font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
          {description}
        </p>
      </div>
    </section>
  );
}

interface NumberedItem {
  num: string;
  title: string;
  body: string;
}

function NumberedGridSection({
  index,
  eyebrow,
  heading,
  items,
}: {
  index: string;
  eyebrow: string;
  heading: React.ReactNode;
  items: NumberedItem[];
}) {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
          <span className="font-mono tabular-nums text-muted-foreground">{index}</span>
          <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mb-16 max-w-3xl text-balance font-serif text-4xl leading-tight sm:text-5xl">
          {heading}
        </h2>
        <ul className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.num} className="flex flex-col gap-3 bg-background p-8 lg:p-10">
              <span className="font-mono text-xs tabular-nums text-brass">{item.num}</span>
              <h3 className="font-serif text-2xl">{item.title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SystemsPage() {
  return (
    <main>
      <SubHero
        eyebrow="Systems"
        title={
          <>
            Everything a modern home needs, <em className="text-brass">nothing it reports.</em>
          </>
        }
        description="Each system is designed for one property, built on hardware you own, and proven to run with the internet cut."
        image="/images/systems.jpg"
        imageAlt="A wall-mounted camera and keypad beside an open living space, with an SUV parked outside at dusk"
      />
      <NumberedGridSection
        index="01"
        eyebrow="What every system includes"
        heading={
          <>
            Built in layers, <em className="text-brass">owned by you.</em>
          </>
        }
        items={[
          {
            num: '01',
            title: 'Local video surveillance',
            body: 'Cameras record to an encrypted recorder inside your property. Footage never leaves unless you choose to export it.',
          },
          {
            num: '02',
            title: 'Access control',
            body: 'Locks and entry points keep their codes on your hardware, not on a vendor server that can be breached or subpoenaed.',
          },
          {
            num: '03',
            title: 'Alarms that work offline',
            body: 'Cut the internet and the alarm still arms, detects and alerts. Connectivity is optional, never a dependency.',
          },
          {
            num: '04',
            title: 'Private automation',
            body: 'Lighting, climate, shades and scenes run on a local controller, so your routines are never logged by a third party.',
          },
          {
            num: '05',
            title: 'Hardened network',
            body: 'Every device is segmented and locked down, so a compromised television cannot reach a camera or a lock.',
          },
          {
            num: '06',
            title: 'Encrypted remote access',
            body: 'When you want to check in from away, you connect directly to your own system, with keys only you hold.',
          },
        ]}
      />
      <section className="border-t border-border bg-card py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div>
            <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
              <span className="font-mono tabular-nums text-muted-foreground">02</span>
              <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
              Quiet protection
            </p>
            <h2 className="text-balance font-serif text-4xl leading-tight sm:text-5xl">
              Security that blends into the architecture.
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Hardware is chosen and placed to suit the property, not a catalogue. Cameras, sensors
              and panels are positioned to protect without announcing themselves, and every device
              is tested the way an attacker would test it before handover.
            </p>
          </div>
          <ImageWithFallback
            src="/images/quiet-protection.jpg"
            alt="A discreet camera mounted beside the entrance of a modern home at dusk"
            className="aspect-[3/2] w-full rounded-sm object-cover"
            loading="lazy"
          />
        </div>
      </section>
      <ConsultationCTA />
    </main>
  );
}

export function FleetPage() {
  return (
    <main>
      <SubHero
        eyebrow="Fleet"
        title={
          <>
            Every mile is data. <em className="text-brass">Keep it yours.</em>
          </>
        }
        description="Vehicles hold your schedule, your routes and your livelihood. We secure them on hardware you own."
        image="/images/fleet.jpg"
        imageAlt="A black SUV driving a coastal mountain road at dusk"
      />
      <NumberedGridSection
        index="01"
        eyebrow="Vehicles and fleets"
        heading={
          <>
            For executives and <em className="text-brass">fleet owners.</em>
          </>
        }
        items={[
          {
            num: '01',
            title: 'Movement stays private',
            body: 'Modern vehicles report every mile they drive. We help limit what leaves the vehicle, so your routes are not a record someone else keeps.',
          },
          {
            num: '02',
            title: 'Secured parking and garages',
            body: 'Driveways, garages and depots are covered by the same local, encrypted cameras and access control as the main property.',
          },
          {
            num: '03',
            title: 'Fleet visibility you own',
            body: 'For businesses, vehicle locations and logs are kept on your own hardware rather than a subscription tracking platform.',
          },
          {
            num: '04',
            title: 'Keys and access under control',
            body: 'Who can open, start or move a vehicle is decided by you, logged locally, and revocable in seconds.',
          },
        ]}
      />
      <ConsultationCTA />
    </main>
  );
}

export function OfficesPage() {
  return (
    <main>
      <SubHero
        eyebrow="Offices"
        title={
          <>
            What is said in the room <em className="text-brass">stays in the room.</em>
          </>
        }
        description="Your office holds your livelihood. Its security should run on hardware you own, not on someone else's server."
        image="/images/office.jpg"
        imageAlt="A dark executive office with a leather chair, desk and discreet wall-mounted security panel"
      />
      <NumberedGridSection
        index="01"
        eyebrow="For businesses"
        heading={
          <>
            Offices built for <em className="text-brass">discretion.</em>
          </>
        }
        items={[
          {
            num: '01',
            title: 'Private executive suites',
            body: 'Offices where conversations, documents and visitors stay private, with no voice assistants or cloud cameras listening in.',
          },
          {
            num: '02',
            title: 'Access you can audit',
            body: 'Entry logs are stored on site and encrypted, so you know exactly who came and went, and nobody else does.',
          },
          {
            num: '03',
            title: 'Meeting rooms without leaks',
            body: 'Displays, conferencing and room controls are isolated from the wider network and from vendor clouds.',
          },
          {
            num: '04',
            title: 'Business continuity',
            body: 'If the internet goes down, security and building automation keep running exactly as before.',
          },
        ]}
      />
      <ConsultationCTA />
    </main>
  );
}

export function PricingPage() {
  return (
    <main>
      <SubHero
        eyebrow="Pricing"
        title={
          <>
            Pay once. <em className="text-brass">Own it outright.</em>
          </>
        }
        description="The system is yours outright, with no monthly bill, no subscription, and no contract to escape."
        image="/images/about-intro.jpg"
        imageAlt="A black recorder, camera dome and tablet on a marble counter in a living room overlooking the water at dusk"
      />
      <NumberedGridSection
        index="01"
        eyebrow="How pricing works"
        heading={
          <>
            No rent on <em className="text-brass">your own privacy.</em>
          </>
        }
        items={[
          {
            num: '01',
            title: 'One project price',
            body: 'Every system is quoted after the private consultation, based on your property and what it needs to protect.',
          },
          {
            num: '02',
            title: 'No monthly bill',
            body: 'There is no cloud to rent and no subscription to keep paying. The system keeps working whether or not you ever call us again.',
          },
          {
            num: '03',
            title: 'No contract to escape',
            body: 'Ownership transfers to you at handover, along with every key and credential. Nothing is held back.',
          },
          {
            num: '04',
            title: 'Optional ongoing care',
            body: 'If you want help later, maintenance and upgrades are available on request, never as a condition of the system working.',
          },
        ]}
      />
      <ConsultationCTA heading="Every quote starts with a private consultation." />
    </main>
  );
}

export function AboutPage() {
  return (
    <main>
      <SubHero
        eyebrow="About"
        title={
          <>
            Built the other way <em className="text-brass">around.</em>
          </>
        }
        description="Most connected systems depend on a company's servers to function. Ours depend on nothing but the hardware in your space."
        image="/images/about-intro.jpg"
        imageAlt="A black recorder, camera dome and tablet on a marble counter in a living room overlooking the water at dusk"
      />
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div>
            <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
              <span className="font-mono tabular-nums text-muted-foreground">01</span>
              <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
              Why we exist
            </p>
            <h2 className="text-balance font-serif text-4xl leading-tight sm:text-5xl">
              The smartest spaces <em className="text-brass">leak the most.</em>
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              A modern automated space is a fleet of small computers, and almost every one of them
              is designed to send your life somewhere else. For an executive or public figure that
              becomes a map: when you are home, when you travel, who visits, and where the safe is.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              We build systems with no backend to breach, because there is no backend. Your
              hardware, your keys, and nothing that needs to phone home to work.
            </p>
          </div>
          <ImageWithFallback
            src="/images/quiet-conversation.jpg"
            alt="Architectural plans, a tablet and security cameras laid out on a black marble desk"
            className="aspect-[3/2] w-full rounded-sm object-cover"
            loading="lazy"
          />
        </div>
      </section>

      <section className="border-t border-border bg-card py-24 lg:py-32">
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
                    alt="A dark executive office"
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
                    alt="A dark front door with brass-trimmed hardware"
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
                    alt="A modern home interior at dusk"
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

const FAQ_ITEMS = [
  {
    q: 'Does the system really work without the internet?',
    a: 'Yes. Cut the internet line and nothing stops working. Cameras keep recording, locks keep working and alarms keep arming and alerting. Connectivity is optional.',
  },
  {
    q: 'Can I still check my cameras when I am away?',
    a: 'Yes. Remote access connects directly to your own system over an encrypted link, using keys that only you hold. No vendor server sits in between.',
  },
  {
    q: 'Who can see my footage?',
    a: 'Only you. Everything is encrypted by default, and the only keys that can read your data are inside your space, not ours.',
  },
  {
    q: 'Is there a monthly fee?',
    a: 'No. The system is yours outright, with no monthly bill, no subscription and no contract to escape.',
  },
  {
    q: 'What happens after handover?',
    a: 'Ownership, keys and credentials transfer to you. Nothing is left reporting to us. Ongoing care is available if you want it, but never required.',
  },
  {
    q: 'Do you cover offices and vehicles?',
    a: 'Yes. We secure homes, offices and fleets, each designed for one property and running on hardware you own.',
  },
];

export function FaqPage() {
  return (
    <main>
      <SubHero
        eyebrow="FAQ"
        title={
          <>
            Questions, answered <em className="text-brass">plainly.</em>
          </>
        }
        description="What to expect from a security system that never calls home."
        image="/images/entry.jpg"
        imageAlt="A dark front door with a brass-ringed camera and brushed bronze handle at a lit modern entry"
      />
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
            <span className="font-mono tabular-nums text-muted-foreground">01</span>
            <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
            Frequently asked
          </p>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl sm:text-2xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    className="size-5 shrink-0 text-brass transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ConsultationCTA
        heading={
          <>
            Still have a question? <em className="text-brass">Ask us directly.</em>
          </>
        }
      />
    </main>
  );
}

export function ConsultationPage() {
  return (
    <main>
      <SubHero
        eyebrow="Private consultation"
        title={
          <>
            It starts with <em className="text-brass">a quiet conversation.</em>
          </>
        }
        description="We map what is connected today, what is listening, and what leaves the property."
        image="/images/quiet-conversation.jpg"
        imageAlt="Architectural plans, a tablet and security cameras laid out on a black marble desk"
      />
      <NumberedGridSection
        index="01"
        eyebrow="How the consultation works"
        heading={
          <>
            Before anything is built, <em className="text-brass">we listen.</em>
          </>
        }
        items={[
          {
            num: '01',
            title: 'A quiet first conversation',
            body: 'We talk about your property, your routines and what concerns you, privately and without obligation.',
          },
          {
            num: '02',
            title: 'Mapping what is connected',
            body: 'We identify every device on the property: cameras, locks, assistants, televisions, thermostats and vehicles.',
          },
          {
            num: '03',
            title: 'Finding what leaves the property',
            body: 'We show you exactly which devices are listening, and where your data is being sent today.',
          },
          {
            num: '04',
            title: 'A plan for your space only',
            body: 'You receive a clear proposal for a system drawn around your property, with a single project price.',
          },
        ]}
      />
      <ConsultationCTA
        heading={
          <>
            Ready when you are. <em className="text-brass">Request a consultation.</em>
          </>
        }
      />
    </main>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [spaceType, setSpaceType] = useState<'Residence' | 'Fleet' | 'Office' | 'Combined'>('Residence');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <main>
      <div className="pt-16">
        <section id="contact" className="relative scroll-mt-16 overflow-hidden py-24 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
            <div className="flex flex-col justify-center">
              <p className="mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-brass">
                <span className="font-mono tabular-nums text-muted-foreground">05</span>
                <span className="h-px w-10 bg-brass/50" aria-hidden="true" />
                Contact
              </p>
              <h1 className="text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                If your data would be worth money or leverage to a stranger,{' '}
                <em className="text-brass">this is built for you.</em>
              </h1>
              <p className="mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground">
                Every engagement begins with a private consultation. Tell us a little about your
                space and we will reply directly.
              </p>

              <dl className="mt-10 flex flex-col divide-y divide-border border-y border-border">
                <div className="flex items-center gap-4 py-5">
                  <dt className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="size-4 text-brass" aria-hidden="true" />
                    <span className="w-16">Email</span>
                  </dt>
                  <dd>
                    <a
                      href="mailto:lamisonj19@gmail.com"
                      className="break-all transition-colors hover:text-brass"
                    >
                      lamisonj19@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-4 py-5">
                  <dt className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="size-4 text-brass" aria-hidden="true" />
                    <span className="w-16">Service</span>
                  </dt>
                  <dd>Local area</dd>
                </div>
              </dl>

              {submitted ? (
                <div className="mt-10 rounded-sm border border-brass/40 bg-card p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden="true" />
                    <div>
                      <h2 className="font-serif text-2xl text-foreground">
                        Consultation request received
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        Thank you, {name}. Your request for a {spaceType.toLowerCase()} consultation
                        has been noted. We reply directly from{' '}
                        <a
                          href="mailto:lamisonj19@gmail.com"
                          className="text-brass underline-offset-4 hover:underline"
                        >
                          lamisonj19@gmail.com
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setNotes('');
                        }}
                        className="mt-4 text-xs uppercase tracking-[0.2em] text-brass underline-offset-4 hover:underline"
                      >
                        Send another note
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Name
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="rounded-sm border border-input bg-card px-4 py-3 text-sm tracking-normal text-foreground placeholder:text-muted-foreground/60 focus:border-brass focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Email
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="rounded-sm border border-input bg-card px-4 py-3 text-sm tracking-normal text-foreground placeholder:text-muted-foreground/60 focus:border-brass focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Space to protect
                    </span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {(['Residence', 'Fleet', 'Office', 'Combined'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSpaceType(option)}
                          className={`whitespace-nowrap rounded-sm border px-3 py-2.5 text-xs transition-colors ${
                            spaceType === option
                              ? 'border-brass bg-brass/15 text-brass'
                              : 'border-border bg-card text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Brief note (optional)
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Property type, fleet size, or what you want to keep private"
                      className="rounded-sm border border-input bg-card px-4 py-3 text-sm tracking-normal text-foreground placeholder:text-muted-foreground/60 focus:border-brass focus:outline-none"
                    />
                  </label>

                  {error && <p className="text-sm text-destructive">{error}</p>}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-brass px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      Request consultation
                    </button>
                    <a
                      href="mailto:lamisonj19@gmail.com?subject=Private%20consultation%20request"
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-border px-5 py-3.5 text-sm text-foreground/85 transition-colors hover:border-brass/60 hover:text-brass"
                    >
                      Email us
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              )}
            </div>

            <ImageWithFallback
              src="/images/contact-intro.jpg"
              alt="A leather notebook, pen and phone on a dark desk with a small camera, overlooking a bay at dusk"
              className="aspect-[4/5] w-full rounded-sm object-cover"
              loading="lazy"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
