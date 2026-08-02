import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";

import { BOUTIQUE, CATEGORIES, instagramLink, whatsappLink } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="text-lg font-semibold tracking-tight">{BOUTIQUE.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {BOUTIQUE.tagline} Hallmarked gold, certified stones, and a catalogue you can
            browse before you ever step inside.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href={instagramLink()}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram className="size-4" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp"
              className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-[0.65rem] font-semibold tracking-luxe text-muted-foreground uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/categories", label: "Categories" },
              { to: "/reviews", label: "Reviews" },
              { to: "/about", label: "About Us" },
              { to: "/faq", label: "FAQ" },
              { to: "/contact", label: "Contact Us" },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-muted-foreground transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] font-semibold tracking-luxe text-muted-foreground uppercase">
            Collections
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  to="/category/$categoryName"
                  params={{ categoryName: category.slug }}
                  className="text-muted-foreground transition-colors hover:text-gold"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] font-semibold tracking-luxe text-muted-foreground uppercase">
            Visit
          </p>
          <address className="mt-4 space-y-1 text-sm whitespace-pre-line text-muted-foreground not-italic">
            {BOUTIQUE.address}
          </address>
          <p className="mt-3 text-sm text-muted-foreground">{BOUTIQUE.phone}</p>
          <p className="text-sm text-muted-foreground">{BOUTIQUE.email}</p>
        </div>
      </div>

      <div className="border-t border-border px-4 py-6 text-center sm:px-6 lg:px-8">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {BOUTIQUE.name}. All rights reserved. Catalogue prices
          are indicative and confirmed in store.
        </p>
      </div>
    </footer>
  );
}
