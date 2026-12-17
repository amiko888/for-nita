# A little note for Nita

A responsive Next.js site with a soft editorial design and a message form.
Messages are sent through a Next.js API route using Resend.

## 1. Add your photos

Put photos in:

- `public/photos/nita-1.jpg`

Only use photos that Nita would be comfortable seeing on a private page.

## 2. Email delivery (Resend)

1. Create a free account at https://resend.com.
2. Create an API key.
3. Copy `.env.example` to `.env.local` and fill in:

```
RESEND_API_KEY=re_your_key
CONTACT_EMAIL=amikodavlasheridze188@gmail.com
```

Until you verify your own domain, Resend only delivers to the email you signed up with, and you should keep the default test sender (`beth.t@example.com`). After you verify a domain, set `RESEND_FROM_EMAIL` to an address on that domain.

## 3. Deploy to Vercel

1. Upload this project to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. In Vercel project settings, add the same environment variables as `.env.local`.
4. Deploy, send a test message, and confirm it arrives.

Preview locally:

```bash
npm install
npm run dev
```

## Before sharing the link

- Add the photo.
- Add Resend env vars on Vercel.
- Send a test message yourself.
- Share the site privately. Anyone with the URL can view it; the page is not password-protected.
- The visitor can leave the page without replying. Respect her answer and space.
