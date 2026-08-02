import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BOUTIQUE, instagramLink, mapsLink, whatsappLink } from "@/lib/catalog";

const TITLE = "Contact Us — Ghanshyam Jewellers";
const DESCRIPTION =
  "Reach Ghanshyam Jewellers on WhatsApp or Instagram, visit our Surendranagar store, or send an inquiry about a piece in the catalogue.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please add your name, email and message");
      return;
    }
    toast.success("Thanks — we'll be in touch within one business day");
    setForm({ name: "", email: "", phone: "", message: "" });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="max-w-xl">
        <span className="eyebrow">Contact</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Talk to a jeweller
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Message us about any piece in the catalogue, book a fitting, or drop by the store.
        </p>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="grid size-11 place-items-center rounded-full bg-accent text-gold">
            <MessageCircle className="size-5" />
          </div>
          <h2 className="mt-5 text-base font-semibold">WhatsApp</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Fastest reply — send us a piece name and we'll confirm availability.
          </p>
          <Button asChild className="mt-5 w-full rounded-full font-semibold">
            <a href={whatsappLink()} target="_blank" rel="noreferrer noopener">
              Start a chat
            </a>
          </Button>
        </article>

        <article className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="grid size-11 place-items-center rounded-full bg-accent text-gold">
            <Instagram className="size-5" />
          </div>
          <h2 className="mt-5 text-base font-semibold">Instagram</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            New pieces, behind-the-bench clips and custom work.
          </p>
          <Button asChild variant="outline" className="mt-5 w-full rounded-full font-semibold">
            <a href={instagramLink()} target="_blank" rel="noreferrer noopener">
              @{BOUTIQUE.instagram}
            </a>
          </Button>
        </article>

        <article className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="grid size-11 place-items-center rounded-full bg-accent text-gold">
            <MapPin className="size-5" />
          </div>
          <h2 className="mt-5 text-base font-semibold">Store address</h2>
          <address className="mt-2 text-sm whitespace-pre-line text-muted-foreground not-italic">
            {BOUTIQUE.address}
          </address>
          <Button asChild variant="outline" className="mt-5 w-full rounded-full font-semibold">
            <a href={mapsLink()} target="_blank" rel="noreferrer noopener">
              Get directions
            </a>
          </Button>
        </article>

        <article className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="grid size-11 place-items-center rounded-full bg-accent text-gold">
            <Clock className="size-5" />
          </div>
          <h2 className="mt-5 text-base font-semibold">Store hours</h2>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {BOUTIQUE.hours.map((row) => (
                <tr key={row.day} className="border-b border-border/70 last:border-0">
                  <th scope="row" className="py-2 text-left font-medium">
                    {row.day}
                  </th>
                  <td className="py-2 text-right text-muted-foreground">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <a
              href={`tel:${BOUTIQUE.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-gold"
            >
              <Phone className="size-4 shrink-0" />
              <span className="truncate">{BOUTIQUE.phone}</span>
            </a>
            <a
              href={`mailto:${BOUTIQUE.email}`}
              className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-gold"
            >
              <Mail className="size-4 shrink-0" />
              <span className="truncate">{BOUTIQUE.email}</span>
            </a>
          </div>
        </article>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-semibold tracking-tight">Send an inquiry</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell us what you're looking for and we'll come back with options and pricing.
          </p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone (optional)</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 555 000 0000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="I'd like to know more about the Aurora Solitaire Ring…"
              />
            </div>
            <Button type="submit" className="rounded-full font-semibold">
              Send inquiry
            </Button>
          </form>
        </section>

        <section className="overflow-hidden rounded-2xl border border-border shadow-soft">
          <iframe
            title="Ghanshyam Jewellers store location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(BOUTIQUE.mapsQuery)}&output=embed`}
            loading="lazy"
            className="h-80 w-full border-0 lg:h-full"
          />
        </section>
      </div>
    </div>
  );
}
