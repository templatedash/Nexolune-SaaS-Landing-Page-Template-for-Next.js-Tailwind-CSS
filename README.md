# Nexolune — SaaS Landing Page Template for Next.js & Tailwind CSS

An original SaaS landing page template by **[Templatedash](https://templatedash.com)**.

Built with **Next.js (App Router)**, **React**, **TypeScript** and **Tailwind CSS v4**. No UI kits, no stock photos, and no third-party icon packs.

## Sections

- Floating pill navbar with a mobile menu
- Dark split hero with email signup and an automation-flow visual (built in HTML/CSS, no screenshots)
- Row of customer names (fictional)
- Three zig-zag feature spotlights, each with its own illustration
- "How it works" steps with a sticky heading, plus a stats row
- Testimonials with one large featured quote
- Pricing with a monthly/yearly switch
- FAQ accordion (native `<details>`, no JavaScript)
- Call-to-action banner and a footer with a large wordmark

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Requires **Node.js 20.9 or newer**. To create a production build, run `npm run build` and then `npm start`.

## Customise

| What | Where |
| --- | --- |
| All text, pricing, FAQ, testimonials | `src/lib/site.ts` |
| Colours and fonts (design tokens) | `src/app/globals.css` (`@theme` block) |
| Fonts | `src/app/layout.tsx` |
| Logo and icons | `src/components/icons.tsx` |

**Before you go live, replace the demo content.** "Nexolune", the customer names, the testimonials and the numbers (for example "12,000+ teams", "99.98% uptime") are fictional placeholders. Don't publish them as real claims about your product.

## License

This template is **not open source**. Your rights depend on the license you bought on Templatedash:

| License | Use it for |
| --- | --- |
| Regular | 1 end product where your users are **not** charged |
| Extended | 1 end product where your users **are** charged (SaaS, subscriptions, paid apps) |

You may not resell or redistribute the template or its source code, or publish the source in a public repository. See `LICENSE` and the [Templatedash Terms of Service](https://templatedash.com/terms-of-service) (Section 4 and Section 6). The Terms of Service take precedence.

### Third-party credits

- [Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com): MIT License.
- Fonts: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [DM Sans](https://fonts.google.com/specimen/DM+Sans): SIL Open Font License 1.1. They load through `next/font`, so no font files are bundled.
- Icons, logo mark and illustrations: made for this template and covered by your Templatedash license.

## Support

Visit [templatedash.com/contact](https://templatedash.com/contact).

## Deploy

Deploy on [Vercel](https://vercel.com/new) or any other host that supports Next.js.
