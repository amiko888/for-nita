# A little note for Nita

A responsive Next.js site with a soft editorial design and a message form.
Messages are sent to your inbox through FormSubmit, so there is no Resend account,
API key, `.env.local`, or custom API route to configure.

## 1. Add your two photos

Put your own photos in:

- `public/photos/nita-1.jpg`
- `public/photos/nita-2.jpg`

Only use photos that Nita would be comfortable seeing on a private page.

## 2. Email delivery (FormSubmit)

The form is configured to send messages to `amikodavlasheridze188@gmail.com`.

On the first submission, FormSubmit will send an activation/confirmation email
to that inbox. Open it and confirm the address. After confirmation, form
submissions can be delivered there.

FormSubmit is a third-party service. The recipient address is visible in the
frontend source, so this is a simple setup rather than a private server-side
integration. If spam becomes a problem, switch to a server-side email provider.

## 3. Deploy to Vercel

1. Upload this project to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Vercel detects Next.js automatically and deploys it.
4. Add no environment variables; none are required for this FormSubmit setup.

You do not need to run the project locally. You can deploy directly from GitHub.
If you do want to preview it on your computer, install Node.js and run:

```bash
npm install
npm run dev
```

## Before sharing the link

- Add the two photos.
- Deploy to Vercel.
- Send a test message yourself and confirm the FormSubmit activation email.
- Share the site privately. Anyone with the URL can view it; the page is not
  password-protected.
- The visitor can leave the page without replying. Respect her answer and space.
