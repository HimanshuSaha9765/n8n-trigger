// app/layout.js
import './globals.css';

export const metadata = {
  title: 'n8n Workflow Trigger',
  description: 'Trigger any n8n workflow via its webhook URL',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}