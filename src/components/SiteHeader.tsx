import { Link, useNavigate } from "@tanstack/react-router";
import { Lock, Menu, Search } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BOUTIQUE } from "@/lib/catalog";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/categories", label: "Categories" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate({ to: "/", search: { q: term.trim() || undefined }, hash: "catalog" });
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/75 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Link to="/" className="min-w-0 shrink-0 flex items-center gap-3">
            <img src="/logo.jpg" alt={BOUTIQUE.name} className="h-10 w-auto rounded-md object-contain" />
            <div className="flex flex-col">
              <span className="block truncate text-lg font-semibold tracking-tight text-foreground leading-none">
                {BOUTIQUE.name}
              </span>
              <span className="mt-1 block text-[0.6rem] font-medium tracking-luxe text-muted-foreground uppercase leading-none">
                Fine Jewellery
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-foreground bg-accent" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <form onSubmit={submitSearch} className="relative hidden md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search the collection"
              aria-label="Search the collection"
              className="h-9 w-48 rounded-full bg-card pl-9 text-sm lg:w-60"
            />
          </form>

          <Button
            asChild
            variant="outline"
            size="icon"
            className="size-9 rounded-full border-border hover:border-gold hover:text-gold"
          >
            <Link to="/admin" aria-label="Admin portal">
              <Lock className="size-4" />
            </Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-9 rounded-full border-border lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm">
              <SheetTitle className="text-base font-semibold">{BOUTIQUE.name}</SheetTitle>
              <form onSubmit={submitSearch} className="relative mt-6">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  placeholder="Search the collection"
                  aria-label="Search the collection"
                  className="h-10 rounded-full bg-card pl-9"
                />
              </form>
              <nav className="mt-6 flex flex-col">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    activeOptions={{ exact: item.to === "/" }}
                    activeProps={{ className: "text-foreground" }}
                    inactiveProps={{ className: "text-muted-foreground" }}
                    className="border-b border-border py-3.5 text-sm font-medium transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/faq"
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-gold"
                >
                  FAQ
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
