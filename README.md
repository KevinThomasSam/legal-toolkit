# Legal Toolkit

Minimal starter scaffold for a legal document assistant built with Next.js App Router, TypeScript, Tailwind CSS, MongoDB, S3-compatible direct uploads, NextAuth email login, and Stripe sandbox wiring.

This app intentionally does not include legal business logic or real LLM calls. Search for `TODO` comments to connect your own review rules, LLM provider, S3 bucket policy, Stripe prices, and authorization checks.

## Setup

1. Install dependencies:

```bash
pnpm install
```

2. Copy environment placeholders:

```bash
cp .env.example .env.local
```

3. Fill in `.env.local` with MongoDB, SMTP, S3-compatible storage, and Stripe sandbox values.

4. Run the app:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Included

- Landing page with state and business type selectors.
- Template Library with 3 JSON templates and schema-driven fillable forms.
- Workspace upload flow using a server-generated S3 presigned PUT URL.
- Mock `/api/ai-check` route returning structured issue JSON.
- Stripe checkout route stub for "Request review".
- Admin page scaffold for review requests.
- MongoDB helpers and Mongoose models for User, Template, Document, and ReviewRequest.

## Developer Checklist

- Replace mocked AI checks in `lib/ai-checks.ts` with deterministic checks or an LLM call.
- Add authorization to API routes and admin pages.
- Configure S3 CORS so browser PUT uploads are allowed.
- Replace Stripe price IDs with sandbox values.
- Seed templates into MongoDB if you want editable templates.
- Add tests around template validation and document review workflows.

This scaffold is not legal advice and should be reviewed by counsel before use in any real workflow.
