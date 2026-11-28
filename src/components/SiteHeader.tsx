import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {BrandMark} from './BrandMark';
import {Link, useRouter} from './RouterContext';

const NAV_ITEMS = [
  {label: 'Systems', href: '/systems'},
  {label: 'Fleet', href: '/fleet'},
  {label: 'Offices', href: '/offices'},
  {label: 'Pricing', href: '/pricing'},
  {label: 'About', href: '/about'},
  {label: 'FAQ', href: '/faq'},
];

export function SiteHeader() {
  const {pathname} = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        <Link
          aria-label="Just Luxury Services, home"
          href="/"
          className="shrink-0 whitespace-nowrap"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 text-sm transition-colors hover:text-foreground ${
                  active ? 'text-foreground underline underline-offset-8 decoration-brass' : 'text-muted-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="whitespace-nowrap shrink-0 rounded-sm border border-brass/60 px-4 py-2 text-sm text-brass transition-colors hover:bg-brass hover:text-primary-foreground"
          >
            Private consultation
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center text-foreground lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
          <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background/95 px-6 py-6 backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-1.5 text-base transition-colors ${
                    active ? 'text-brass' : 'text-foreground/85 hover:text-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center justify-center rounded-sm bg-brass px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Private consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
