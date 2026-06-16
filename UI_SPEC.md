# Legal Toolkit UI Spec

## Landing Page

The first screen introduces Legal Toolkit as a work-focused document assistant for small business legal paperwork. It uses a simple two-column responsive layout: primary copy and intake controls on the left, a compact checklist preview on the right. The intake controls include a state dropdown and a business type selector. Primary actions route to the Template Library and Workspace.

## Workspace Layout

The workspace is a restrained dashboard with three areas: upload, document status, and review actions. The upload card accepts a file, asks the API for a presigned S3 PUT URL, then uploads directly from the browser. The document status area shows the returned document id and lets the user run a mocked AI check. The review action starts a Stripe sandbox checkout flow for "Request review".

## AI Checklist Card

The AI checklist card displays structured issues from `/api/ai-check`. Each issue includes severity, title, message, and location. The card should make it obvious that checks are advisory placeholders until a real LLM or deterministic legal review engine is connected. Empty states should stay calm and useful.
