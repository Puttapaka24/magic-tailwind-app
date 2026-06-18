import "./globals.css";

export default function RootLayout({ children }) {
  return (
    // We add suppressHydrationWarning here to tell Next.js to ignore browser extension updates
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}