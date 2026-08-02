import { createFileRoute } from "@tanstack/react-router";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/catalog";

const TITLE = "FAQ — Ghanshyam Jewellers";
const DESCRIPTION =
  "Answers on custom orders, gold and diamond certification, repairs, resizing and store visit policies at Ghanshyam Jewellers.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: FaqPage,
});

const FAQS = [
  {
    q: "Do you take custom orders?",
    a: "Yes. Bring a reference, a sketch or an old piece and we'll quote a design in 2–3 days. Custom work typically takes 3–5 weeks depending on stone sourcing, with a 40% deposit to begin.",
  },
  {
    q: "Are your gold and diamonds certified?",
    a: "All gold is hallmarked — 750 for 18K and 916 for 22K — and stamped on the piece. Diamonds above 0.30ct ship with an IGI or GIA report; smaller melee stones are covered by our own in-house grading sheet.",
  },
  {
    q: "Can I have a piece resized or repaired?",
    a: "Resizing is free within 90 days of purchase and charged at cost after that. We also re-tip prongs, re-polish, re-rhodium and restring pearls — including pieces you did not buy from us.",
  },
  {
    q: "Do I need an appointment to visit?",
    a: "Walk-ins are welcome during opening hours. For high-value pieces or bridal consultations we recommend booking, so a jeweller can set aside an hour and have the stones ready.",
  },
  {
    q: "Are catalogue prices final?",
    a: "Catalogue prices are indicative and track the daily gold rate. We confirm the exact figure in store or over WhatsApp before any commitment, with metal weight and stone cost itemised.",
  },
  {
    q: "Do you ship or deliver?",
    a: "We ship insured within the country and hand-deliver locally by appointment. International orders are quoted case by case, including duties and certification paperwork.",
  },
  {
    q: "What is your return policy?",
    a: "Unworn stock pieces can be exchanged or refunded within 14 days with the invoice and certificate. Custom and engraved work is non-refundable, but we will always correct a fit or finish issue.",
  },
];

function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <header>
        <span className="eyebrow">Help</span>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Frequently asked questions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Custom orders, certification, repairs and store visits — the things customers ask us
          most.
        </p>
      </header>

      <Accordion type="single" collapsible className="mt-10">
        {FAQS.map((faq) => (
          <AccordionItem
            key={faq.q}
            value={faq.q}
            className="mb-3 rounded-2xl border border-border bg-card px-5 shadow-soft last:border-b"
          >
            <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-10 rounded-2xl border border-border bg-accent/60 p-6 text-center">
        <h2 className="text-base font-semibold">Still have a question?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Message the atelier directly and a jeweller will answer.
        </p>
        <Button asChild className="mt-5 rounded-full font-semibold">
          <a href={whatsappLink()} target="_blank" rel="noreferrer noopener">
            Ask on WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
