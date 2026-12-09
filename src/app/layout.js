import "./globals.css";

export const metadata = {
  title: "StudyPay — Focus Better",
  description: "Make time. Pay it back. A focused study-time tracker.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
