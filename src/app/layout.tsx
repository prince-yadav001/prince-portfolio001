import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/theme-provider';
import { Navigation } from '@/components/navigation';

export const metadata: Metadata = {
  title: 'Prince - Full Stack Developer Portfolio',
  description: "Prince - Full Stack Developer specializing in React, TypeScript, Node.js, and modern web technologies. Passionate about creating exceptional digital experiences.",
  openGraph: {
    title: 'Prince - Full Stack Developer Portfolio',
    description: 'Full Stack Developer specializing in React, TypeScript, Node.js, and modern web technologies.',
    type: 'website',
    images: ['https://i.postimg.cc/DwZ0sQWH/IMG-20250130-WA0002-removebg-preview-1.png']
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="https://i.postimg.cc/DwZ0sQWH/IMG-20250130-WA0002-removebg-preview-1.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navigation />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
