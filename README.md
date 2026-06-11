# ⚡ n8n Workflow Trigger

A modern, responsive dashboard that lets you trigger any n8n workflow via its webhook URL. Built with **Next.js**, **Tailwind CSS**, and **vanilla fetch** – clean, secure, and easy to extend.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38b2ac?logo=tailwind-css)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://vercel.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## 📸 Preview

![Dashboard Screenshot](./assets/screenshot.png)

> Create an assets folder and place screenshot.png inside it.

---

## 🔧 Features

- **Multi-workflow support** – define as many n8n webhooks as you want in a single config file.
- **Dynamic forms** – each workflow can have custom input fields (email, text, textarea, etc.).
- **Client-side execution** – no backend needed; requests are sent directly from your browser using the Fetch API.
- **Secure URLs** – webhook URLs are stored in environment variables and never exposed in source code.
- **Live response panel** – shows HTTP status (color-coded), formatted JSON response, and error details.
- **Responsive & mobile-friendly** – works seamlessly on desktop, tablet, and phone.
- **One-click deploy** to Vercel.

---

## 🧰 Tech Stack

| Area | Technology |
|--------|------------|
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS |
| **Language** | JavaScript (ES6+), JSX |
| **Hosting** | Vercel |
| **Automation** | n8n (Cloud or Self-Hosted) |

---

## 📁 Project Structure

```text
n8n-trigger/
├── app/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── components/
│   ├── WorkflowCard.js
│   ├── WorkflowForm.js
│   └── ResponsePanel.js
├── config/
│   └── workflows.js
├── public/
├── assets/
│   └── screenshot.png
├── .env.local.example
├── .gitignore
├── jsconfig.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later
- An n8n instance (Cloud or Self-Hosted)
- At least one active Webhook workflow in n8n

### 1. Clone & Install

```bash
git clone https://github.com/your-username/n8n-trigger.git
cd n8n-trigger
npm install
```

### 2. Set Up Environment Variables

Copy the example file:

```bash
cp .env.local.example .env.local
```

Add your webhook URLs inside `.env.local`:

```env
NEXT_PUBLIC_WEBHOOK_SEND_EMAIL=https://your-n8n-instance.com/webhook/send-email
```

💡 Add as many variables as you have workflows. The `NEXT_PUBLIC_` prefix is required because the application accesses these variables from the browser.

### 3. Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

in your browser.

---

## 🌐 Deployment (Vercel)

### 1. Push to GitHub

Make sure `.env.local` is listed in `.gitignore`.

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Import Repository in Vercel

- Log in to Vercel
- Click **Add New Project**
- Import your GitHub repository
- Configure environment variables

### 3. Add Environment Variables

Add the same variables you use locally:

```env
NEXT_PUBLIC_WEBHOOK_SEND_EMAIL=https://your-n8n-instance.com/webhook/send-email
```

### 4. Deploy

Click **Deploy**.

Your dashboard should be live within a minute.

---

## ⚙️ Configuration

All workflows are managed from:

```text
config/workflows.js
```

Example:

```javascript
export const workflows = [
  {
    id: "send-email",
    name: "Send Welcome Email",
    description: "Sends a welcome email via n8n + Gmail",
    method: "POST",
    url: process.env.NEXT_PUBLIC_WEBHOOK_SEND_EMAIL,
    inputs: [
      {
        key: "email",
        label: "Recipient Email",
        type: "email",
        required: true,
      },
      {
        key: "name",
        label: "Recipient Name",
        type: "text",
        required: true,
      },
    ],
  },
];
```

### Workflow Properties

| Property | Description |
|----------|-------------|
| `id` | Unique identifier used internally |
| `name` | Displayed on the workflow card |
| `description` | Short description shown to users |
| `method` | HTTP method (`POST`, `GET`, `PUT`, `DELETE`, etc.) |
| `url` | Webhook URL loaded from environment variables |
| `inputs` | Array of form fields rendered dynamically |

### Input Properties

| Property | Description |
|----------|-------------|
| `key` | JSON property name |
| `label` | Label displayed above the field |
| `type` | HTML input type (`text`, `email`, `textarea`, etc.) |
| `required` | Whether the field is mandatory |

To add a new workflow, simply append another object to the `workflows` array and define its environment variable.

---

## 🔒 Security

- Webhook URLs are never hard-coded into the repository.
- URLs are injected from environment variables during build and deployment.
- `.env.local` is excluded from version control.
- No serverless functions, API routes, or proxy layers are required.
- Requests are sent directly from the browser using the Fetch API.
- This setup is suitable when webhook URLs already contain secure n8n-generated tokens.

---

## 🧪 Testing

1. Run the application locally:

```bash
npm run dev
```

2. Ensure your n8n workflow is active.

3. Enable CORS in your Webhook node if required.

4. Submit a workflow form.

5. Verify:
   - Request reaches n8n
   - Response status is displayed correctly
   - JSON output appears in the response panel

---

## ✨ Roadmap

- Dropdown and select inputs
- Checkbox and radio fields
- Date and time pickers
- Authentication / Login
- Role-based access control
- Request history stored in localStorage
- Dark mode toggle
- Copy cURL button
- Export request logs
- Workflow grouping and categories

---

## 👤 Author

## 👤 Author

**Himanshu Saha**

[![GitHub](https://img.shields.io/badge/GitHub-HimanshuSah9765-black?logo=github)](https://github.com/HimanshuSah9765)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Himanshu%20Saha-blue?logo=linkedin)](https://www.linkedin.com/in/himanshu-saha-india/)

---

## 📜 License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.