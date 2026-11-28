# Marspanel

Corporate marketing site for **Marspanel** — software development, cloud, digital products, AI, and related technology services.

## Stack

- [Next.js](https://nextjs.org/) (App Router)
- TypeScript + Tailwind CSS
- [Phosphor Icons](https://phosphoricons.com/)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Company details (CAC / RC number)

Edit [`lib/site-config.ts`](lib/site-config.ts):

```ts
registration: {
  rcNumber: "RC 123456", // set when CAC is ready
  rcPlaceholder: "...",  // ignored when rcNumber is set
  entityType: "Private Company Limited by Shares",
},
contact: {
  email: "hello@marspanel.app",
  phone: "+234 ...",
  address: "Your office address",
},
```

The footer and About page use these values automatically.

## Contact form email (optional)

Submissions are validated server-side in [`app/actions/contact.ts`](app/actions/contact.ts). By default, successful submissions are logged on the server. To send email, integrate Resend, Nodemailer, or your provider in that action and add the required environment variables to `.env.local`.

## Deployment

Deploy on [Vercel](https://vercel.com/) or any platform that supports Next.js. Set `siteConfig.url` in `lib/site-config.ts` to your production domain for correct Open Graph metadata.

## Logo

Brand logo (SVG): [`public/logo.svg`](public/logo.svg), rendered via [`components/MarspanelMark.tsx`](components/MarspanelMark.tsx)