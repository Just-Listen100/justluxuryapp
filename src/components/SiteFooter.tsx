import {BrandMark} from './BrandMark';
import {Link} from './RouterContext';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-16 lg:flex-row lg:justify-between lg:px-10">
        <div className="flex max-w-sm flex-col gap-4">
          <Link href="/" aria-label="Just Luxury Services, home" className="w-fit">
            <BrandMark />
          </Link>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your hardware. Your keys. Nothing that phones home.
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <a
              href="tel:+15103477135"
              className="w-fit text-brass underline-offset-4 hover:underline"
            >
              (510) 347-7135
            </a>
            <a
              href="mailto:jlam@justluxuryservices.com"
              className="w-fit text-brass underline-offset-4 hover:underline"
            >
              jlam@justluxuryservices.com
            </a>
            <p className="text-muted-foreground">
              249 W Jackson St, Unit #3051, Hayward, CA 94544
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm">
          <Link className="text-muted-foreground transition-colors hover:text-foreground" href="/systems">
            Systems
          </Link>
          <Link className="text-muted-foreground transition-colors hover:text-foreground" href="/fleet">
            Fleet
          </Link>
          <Link className="text-muted-foreground transition-colors hover:text-foreground" href="/offices">
            Offices
          </Link>
          <Link className="text-muted-foreground transition-colors hover:text-foreground" href="/pricing">
            Pricing
          </Link>
          <Link className="text-muted-foreground transition-colors hover:text-foreground" href="/about">
            About
          </Link>
          <Link className="text-muted-foreground transition-colors hover:text-foreground" href="/faq">
            FAQ
          </Link>
          <Link
            className="text-muted-foreground transition-colors hover:text-foreground"
            href="/consultation"
          >
            How the consultation works
          </Link>
          <Link className="text-muted-foreground transition-colors hover:text-foreground" href="/contact">
            Contact
          </Link>
        </nav>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs text-muted-foreground lg:px-10">
          © 2026 Just Luxury Services. Serving the local area.
        </p>
      </div>
    </footer>
  );
}
