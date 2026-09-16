import "./globals.css";

export const metadata = {
  title: "Student Manager",
  description: "Add, view, update, delete and search students — backed by Supabase.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-page text-ink antialiased">{children}</body>
    </html>
  );
}
