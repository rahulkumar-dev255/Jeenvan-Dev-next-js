import './globals.css';

export const metadata = {
  title: 'Jeevan Dev | Healthcare Platform',
  description: 'Jeevan Dev - connected healthcare platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
