"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Menu, X } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ContactSection } from "@/components/contact-section";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Footer } from "@/components/footer";

const queryClient = new QueryClient();

export default function ContactPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <QueryClientProvider client={queryClient}>
    <div className="min-h-screen bg-background text-foreground flex flex-col">
       <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Image src="https://i.postimg.cc/DwZ0sQWH/IMG-20250130-WA0002-removebg-preview-1.png" alt="Logo" width={32} height={32} />
            <span>{portfolioData.name}</span>
          </Link>
          <nav className="hidden items-center gap-4 md:flex">
            <Link href="/#home" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Home</Link>
            <Link href="/#about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">About</Link>
            <Link href="/work" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Work</Link>
            <Link href="/projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Projects</Link>
            <Link href="/#blog" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Blog</Link>
            <Link href="/contact" className="text-sm font-medium text-primary">Contact</Link>
          </nav>
          <Button onClick={toggleMenu} variant="ghost" size="icon" className="md:hidden">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden">
            <nav className="flex flex-col items-center gap-4 py-4">
                <Link href="/#home" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Home</Link>
                <Link href="/#about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>About</Link>
                <Link href="/work" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Work</Link>
                <Link href="/projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Projects</Link>
                <Link href="/#blog" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Blog</Link>
                <Link href="/contact" className="text-sm font-medium text-primary" onClick={toggleMenu}>Contact</Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <ContactSection />
      </main>
      <Footer />
    </div>
    </QueryClientProvider>
  );
}
