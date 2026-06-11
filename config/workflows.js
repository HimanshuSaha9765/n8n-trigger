// config/workflows.js
export const workflows = [
  {
    id: "send-email",
    name: "Send Welcome Email",
    description: "Sends a welcome email to the provided address",
    method: "POST",
    url: process.env.NEXT_PUBLIC_WEBHOOK_SEND_EMAIL,
    inputs: [
      { key: "email", label: "Recipient Email", type: "email", required: true },
      { key: "name", label: "Recipient Name", type: "text", required: true }
    ]
  }
];