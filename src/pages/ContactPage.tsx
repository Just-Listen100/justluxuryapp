import {ArrowUpRight, CheckCircle2, Mail, MapPin, Phone} from 'lucide-react';
import React, {useState} from 'react';
import {ImageWithFallback} from '../components/ImageWithFallback';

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
                      href="mailto:jlam@justluxuryservices.com"
                      className="break-all transition-colors hover:text-brass"
                    >
                      jlam@justluxuryservices.com
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-4 py-5">
                  <dt className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="size-4 text-brass" aria-hidden="true" />
                    <span className="w-16">Phone</span>
                  </dt>
                  <dd>
                    <a
                      href="tel:+15103477135"
                      className="transition-colors hover:text-brass"
                    >
                      (510) 347-7135
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-4 py-5">
                  <dt className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="size-4 text-brass" aria-hidden="true" />
                    <span className="w-16">Mail</span>
                  </dt>
                  <dd>
                    249 W Jackson St, Unit #3051, Hayward, CA 94544
                  </dd>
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
                          href="mailto:jlam@justluxuryservices.com"
                          className="text-brass underline-offset-4 hover:underline"
                        >
                          jlam@justluxuryservices.com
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
                      href="mailto:jlam@justluxuryservices.com?subject=Private%20consultation%20request"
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
