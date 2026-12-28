# Diversity Janitorial Services website

Lead generation website built with Next.js (App Router), TypeScript, Tailwind CSS and Nodemailer. There is no database or admin portal: quote requests and contact messages are emailed to the business and are not stored anywhere else.

## Run it locally

Requires Node.js 20.9 or newer.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values.
3. `npm run dev`, then open http://localhost:3000

The pages work without any environment variables. The two forms need all of them except `NEXT_PUBLIC_SITE_URL`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` then `npm start` | Production build and server |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live address, no trailing slash. Used for canonical URLs, the sitemap and social previews. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Account that sends the emails. Gmail needs an App Password. |
| `MAIL_FROM` | Sender name and address. |
| `BUSINESS_EMAIL` | Inbox that receives leads. |

## Deploy to Vercel

1. Push the project to a Git repository and import it in Vercel. The default settings work.
2. Add every variable above under Settings > Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to the live domain.
3. Deploy, then redeploy whenever a variable changes.
4. Send one test quote and one test message. Confirm that both arrive in the business inbox, and that the quote confirmation reaches the customer address.
5. Submit `/sitemap.xml` in Google Search Console.

## Where to change things

| To change | Edit |
| --- | --- |
| Phone, email, tagline, navigation | `src/config/site.ts` |
| Services and their included items | `src/config/services.ts` |
| About text, reasons to choose us, industries, service areas | `src/config/content.ts` |
| Form dropdown options | `src/config/form-options.ts` |
| Images | `src/assets/images` (keep the same file names) |
| Colours and fonts | `src/app/globals.css` and `src/app/layout.tsx` |

## How the forms work

`POST /api/quotes` and `POST /api/contact` share one pipeline in `src/lib/server/submission.ts`:

1. Reject requests from other websites and bursts of more than 10 a minute.
2. Validate with the same Zod schema the browser uses.
3. Reject spam using a hidden field and a minimum fill time.
4. Allow 5 accepted submissions per hour from one address.
5. Treat a repeated submission as already received, so it is emailed once.
6. Email the lead to `BUSINESS_EMAIL`, then send the customer a confirmation (quotes only).

The visitor sees the success message only after the mail server accepts the lead email. If sending fails, they see an error with the phone number, their answers stay in the form, and the reason appears in the Vercel logs.

The limits in steps 1, 4 and 5 are kept in memory, so each Vercel server instance counts separately and a restart resets them.

## Image credits

The home, Services, Get a Quote and Contact hero images, the team photo and all service photos are AI-generated artwork supplied for this project. The other photos are from Unsplash under the [Unsplash License](https://unsplash.com/license).
