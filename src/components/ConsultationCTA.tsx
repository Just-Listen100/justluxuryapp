import {ArrowRight} from 'lucide-react';
import React from 'react';
import {Link} from './RouterContext';

interface ConsultationCTAProps {
  heading?: React.ReactNode;
}

export function ConsultationCTA({heading}: ConsultationCTAProps) {
  return (
    <section className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-10 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <h2 className="max-w-3xl text-balance font-serif text-4xl leading-tight sm:text-5xl">
          {heading || (
            <>
              If your data would be worth money or leverage to a stranger,{' '}
              <em className="text-brass">this is built for you.</em>
            </>
          )}
        </h2>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm bg-brass px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Request a private consultation
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
