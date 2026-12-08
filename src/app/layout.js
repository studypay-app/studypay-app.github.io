import "./globals.css";

export const metadata = {
  title: "TIME DEBT — Study Protocol",
  description: "Make time. Pay it back. A focused study-time tracker.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
