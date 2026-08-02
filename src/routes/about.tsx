import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, HeartHandshake, Sparkles } from "lucide-react";

import atelier from "@/assets/atelier.jpg";

const TITLE = "About Us — Ghanshyam Jewellers";
const DESCRIPTION =
  "Since 1998 Ghanshyam Jewellers has hand-finished fine jewellery in hallmarked gold with certified stones. Read about our craftsmanship, purity standards and heritage.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Sparkles,
    title: "Quality Craftsmanship",
    body: "Every setting is cut, filed and polished by hand at our bench. Nothing leaves the atelier without a final inspection under 10x loupe.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent Pricing",
    body: "Metal weight, purity and stone certification are printed on every invoice. No hidden making charges, no negotiated markups.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Support",
    body: "Free resizing within 90 days, lifetime cleaning, and a jeweller who answers your WhatsApp message personally.",
  },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
          <img
            src={atelier}
            alt="Jeweller setting a gemstone into a gold ring at the workbench"
            loading="lazy"
            width={1200}
            height={1408}
            className="aspect-4/5 size-full object-cover"
          />
        </div>

        <div>
          <span className="eyebrow">Our story</span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Three decades at the same bench
          </h1>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Ghanshyam Jewellers began in 1998 as a workshop in Surendranagar, Gujarat. We
              still work from the same building, with the same principle: a piece of jewellery
              should be honest about what it is made of.
            </p>
            <p>
              Our gold is hallmarked at 750 (18K) and 916 (22K), never plated and never
              hollowed to hide weight. Diamonds above 0.30ct arrive with an IGI or GIA report,
              and every stone we set is matched by hand for colour and cut consistency across a
              piece.
            </p>
            <p>
              We do not chase seasonal trends. The catalogue stays deliberately small so each
              design can be refined, repaired and remade for decades — most of our work today
              is for customers who bought their first piece from us in the early 2000s.
            </p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              { k: "1998", v: "Founded" },
              { k: "750 / 916", v: "Hallmarked gold" },
              { k: "IGI · GIA", v: "Certified stones" },
            ].map((stat) => (
              <div key={stat.k}>
                <dt className="text-base font-semibold tracking-tight">{stat.k}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{stat.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mt-20">
        <div className="max-w-xl">
          <span className="eyebrow">What we stand for</span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Core values</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {VALUES.map((value) => (
            <article
              key={value.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
            >
              <div className="grid size-11 place-items-center rounded-full bg-accent text-gold">
                <value.icon className="size-5" />
              </div>
              <h3 className="mt-5 text-base font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
