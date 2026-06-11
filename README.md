# n8n Workflow Trigger

A simple, production-ready dashboard to trigger any n8n workflow via its webhook URL. Built with **Next.js** (App Router), **Tailwind CSS**, and vanilla `fetch`.

## Features
- **Multi-workflow support** – define many workflows in one config file.
- **Dynamic forms** – each workflow can have custom input fields.
- **Client-side execution** – no backend needed; webhooks are called directly from the browser.
- **Secure configuration** – webhook URLs are stored in environment variables, never committed.
- **Clear feedback** – loading state, color-coded HTTP status, formatted JSON response, error handling.
- **Responsive & modern UI** – works on desktop and mobile.

## Project Structure
```
n8n-trigger/
├── app/              # Next.js App Router pages & layout
├── components/       # React components (Card, Form, Response)
├── config/
│   └── workflows.js  # Central workflow definitions
├── .env.local.example
├── .gitignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Getting Started

### 1. Clone & Install
```bash
git clone <your-repo-url> n8n-trigger
cd n8n-trigger
npm install
```

### 2. Configure Environment Variables
Copy the example file:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set your n8n webhook URLs:
```
NEXT_PUBLIC_WEBHOOK_SEND_EMAIL=https://your-n8n-instance.com/webhook/...
NEXT_PUBLIC_WEBHOOK_SLACK_ALERT=https://your-n8n-instance.com/webhook/...
NEXT_PUBLIC_WEBHOOK_GET_DATA=https://your-n8n-instance.com/webhook/...
```

> 🔒 **Security:** The `NEXT_PUBLIC_` prefix is necessary because the requests are made from the browser. This means the URLs will be visible in the client-side code. If you need to hide them completely, you’d have to proxy through an API route. For most n8n webhooks that already use secret tokens in the URL path, this exposure is acceptable. Never commit `.env.local`.

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### 1. Push Your Code to a Git Repository
Make sure `.env.local` is listed in `.gitignore` (already configured).

### 2. Import Project into Vercel
- Go to [Vercel](https://vercel.com) and import your repository.
- Vercel will automatically detect Next.js.

### 3. Add Environment Variables
In your project dashboard, go to **Settings → Environment Variables**. Add each variable exactly as in your `.env.local`:

| Name                          | Value (your webhook URL) |
| ----------------------------- | ------------------------ |
| `NEXT_PUBLIC_WEBHOOK_SEND_EMAIL` | `https://...`            |
| `NEXT_PUBLIC_WEBHOOK_SLACK_ALERT` | `https://...`            |
| `NEXT_PUBLIC_WEBHOOK_GET_DATA`    | `https://...`            |

Add as many variables as your workflows require.

### 4. Deploy
Trigger a deployment (automatic on push, or manual). The environment variables will be embedded at build time.

Your app will be live on a public URL.

## Customisation

### Adding a New Workflow
1. Add a new object to the `workflows` array in `config/workflows.js`.
2. Use a new `NEXT_PUBLIC_WEBHOOK_...` variable for its URL.
3. Define any `inputs` the workflow expects.
4. Set the variable in your local `.env.local` and on Vercel.

Example:
```js
{
  id: "create-ticket",
  name: "Create Support Ticket",
  description: "Creates a new ticket in the helpdesk",
  method: "POST",
  url: process.env.NEXT_PUBLIC_WEBHOOK_CREATE_TICKET,
  inputs: [
    { key: "subject", label: "Subject", type: "text", required: true },
    { key: "priority", label: "Priority", type: "select", required: false } // you can extend the form component
  ]
}
```

### Changing Input Types
The `WorkflowForm` component currently supports `text`, `email`, and `textarea`. To add `select` or other types, edit `components/WorkflowForm.js` and add the necessary JSX inside the conditional.

## License
MIT