import './globals.css';

export const metadata = {
  title: 'One Prompt One Shot',
  description: 'HackToFuture side quest',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"></svg>'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&family=Dela+Gothic+One&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased relative bg-[#1a1a1a]">
        <div className="grid-bg fixed inset-0 z-0"></div>
        <div className="comic-halftone fixed inset-0 z-0"></div>
        <main className="relative z-10 w-full min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
