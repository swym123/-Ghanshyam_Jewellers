# Luxe Catalog

Refine and overhaul the user interface of my existing React/TanStack Router jewelry catalog application. The styling should feel ultra-modern, premium, and sleek, using clean, standard, highly readable system sans-serif fonts (Inter, System UI, or Roboto) instead of decorative or overly fancy typography.

Design & Theme Guidelines

Typography: Clean, sans-serif fonts with crisp weight hierarchy (font-medium, font-semibold) for effortless readability.

Color Palette: Warm luxury neutrals—soft alabaster/cream background (#FAFAFA), deep charcoal text (#1F1F1F), subtle borders (#E5E5E5), and refined warm gold accents (#D4AF37) for highlights and active states.

Components: Use shadcn/ui components (Card, Dialog, Button, Badge, Sheet) with soft elevation shadows and clean micro-interactions.

Page Structures & Navigation

1. Site Navigation Header & Footer

Navbar: Sticky, glassmorphism header (backdrop-blur-md). Contains brand logo, search bar, direct page links (Home, Categories, About Us, Contact Us), and an Admin Portal icon.

Footer: Modern 4-column layout including brand tagline, quick page links, social icons (Instagram, WhatsApp), physical address, and copyright text.

2. Home Page (/)

Hero Banner: Minimalist showcase with headline, brief tagline, and a smooth scroll CTA button ("Explore Catalog").

Interactive Category Cards Grid:

Grid of visual category cards (e.g., Rings, Necklaces, Earrings, Bracelets).

Hovering displays a subtle image scale animation; clicking a category filters or redirects to that specific category page (/category/:categoryName).

Main Catalog Display:

Category filter tabs and search bar.

Product grid displaying product image, title, category tag, metal type, and price/inquiry tag.

Clicking any card opens the detailed ProductModal with high-res photos, specs, review submission form, and "Inquire via WhatsApp" button.

3. Dedicated Category Pages (/category/$categoryName)

Dynamic route that displays a tailored title header for the selected category (e.g., "Rings Collection").

Filtered grid showing only products matching that specific category, with breadcrumb navigation back to Home.

4. About Us Page (/about)

Brand Story Section: Clean two-column layout (editorial image + brand history text detailing craftsmanship, purity standards, and heritage).

Core Values Grid: Minimalist 3-card layout highlighting Quality Craftsmanship, Transparent Pricing, and Customer Support.

5. Contact Us Page (/contact)

Contact Cards: Clean grid displaying:

WhatsApp: Direct link/button ([https://wa.me/](https://wa.me/)...) with pre-filled inquiry text.

Instagram: Direct handle link with a branded icon.

Store Address: Full physical store location with embedded map/directions button.

Store Hours & Phone/Email: Clean tabular overview.

Inquiry Form: Modern form with fields for Name, Email, Phone, and Message.

6. Recommended Added Pages

FAQ Page (/faq): Accordion-style layout covering common questions (Custom orders, Gold/Diamond purity certificates, Repair services, Store visit policies).

Testimonials Page / Section (/reviews): Dedicated page showcasing top customer reviews and star ratings aggregated across products.

Implementation Instructions

Maintain existing backend integrations (Supabase client, database schemas, and Supabase Auth for /admin dashboard).

Utilize TanStack Router file-based routing (src/routes/...) to register new routes (/about, /contact, /category/$categoryName, /faq).

Ensure mobile responsiveness across all components using standard Tailwind breakpoint utilities (sm, md, lg).

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e25aa828-478a-4342-8ca0-2d66edb6d200).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
