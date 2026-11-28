# Le Vélo à Gaufres

Website for **Le Vélo à Gaufres**, a mobile waffle bike available for private and public events. The site presents the offer, menu, ingredients, capacity, social feeds and a contact form.

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) with [TanStack Router](https://tanstack.com/router) (file-based routing)
- [Tailwind CSS 4](https://tailwindcss.com), [MUI](https://mui.com), [Framer Motion](https://motion.dev)
- [React Hook Form](https://react-hook-form.com) for the contact form
- [Resend](https://resend.com) for transactional emails, served by a [Vercel](https://vercel.com) serverless function
- ESLint, Prettier, Husky, Vitest

## Getting started

### Prerequisites

- Node.js (LTS)
- [pnpm](https://pnpm.io)

### Installation

```bash
pnpm install
```

### Environment variables

Create a `.env` file at the project root:

| Variable         | Required | Default                      | Description                        |
| ---------------- | -------- | ---------------------------- | ---------------------------------- |
| `RESEND_API_KEY` | Yes      | -                            | Resend API key used to send emails |
| `EMAIL_ADDRESS`  | No       | `contact@leveloagaufres.fr`  | Recipient of contact form messages |
| `EMAIL_FROM`     | No       | `no-reply@leveloagaufres.fr` | Sender address of outgoing emails  |
| `SITE_URL`       | No       | `https://leveloagaufres.fr`  | Public URL used in email templates |

### Development

```bash
pnpm dev
```

The Vite dev server also serves the `api/*.ts` handlers under `/api`, so `vercel dev` is not needed locally.

## Scripts

| Script         | Description                         |
| -------------- | ----------------------------------- |
| `pnpm dev`     | Start the dev server                |
| `pnpm build`   | Type-check and build for production |
| `pnpm preview` | Preview the production build        |
| `pnpm lint`    | Run ESLint                          |
| `pnpm format`  | Format `src/` with Prettier         |

## Project structure

```
api/                 Vercel serverless functions
  contact.ts         Contact form handler (sends owner + sender emails)
  _emails/           HTML email templates
src/
  assets/            Fonts and images
  components/        Shared components
    sections/        Page sections (hero, about, menu, ingredients, ...)
    ui/              UI primitives (button, input, tooltip, ...)
  routes/            TanStack Router file-based routes
  utils/             Constants and helpers
```

## API

### `POST /api/contact`

Sends a notification to the owner and a confirmation to the sender.

```json
{ "name": "Jane", "email": "jane@example.com", "message": "Hello!" }
```

| Status | Meaning                              |
| ------ | ------------------------------------ |
| `200`  | Emails sent                          |
| `400`  | Missing `name`, `email` or `message` |
| `405`  | Method not allowed                   |
| `500`  | Missing configuration or send failure |

## Deployment

The project is deployed on Vercel. Set the environment variables above in the Vercel project settings.
