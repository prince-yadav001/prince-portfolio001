"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Menu, X } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-background text-foreground">
       <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <Image src="https://i.postimg.cc/DwZ0sQWH/IMG-20250130-WA0002-removebg-preview-1.png" alt="Logo" width={32} height={32} />
            <span>{portfolioData.name}</span>
          </Link>
          <nav className="hidden items-center gap-4 md:flex">
            <Link href="/work" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Work</Link>
            <Link href="/projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Projects</Link>
            <Link href="/contact" className="text-sm font-medium text-primary">Contact</Link>
          </nav>
          <Button onClick={toggleMenu} variant="ghost" size="icon" className="md:hidden">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden">
            <nav className="flex flex-col items-center gap-4 py-4">
                <Link href="/work" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Work</Link>
                <Link href="/projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Projects</Link>
                <Link href="/contact" className="text-sm font-medium text-primary" onClick={toggleMenu}>Contact</Link>
            </nav>
          </div>
        )}
      </header>

      <main className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20">
        <section id="contact" className="text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Get In Touch</h2>
          <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
            I'm currently open to new opportunities. If you have a project in mind or just want to connect, feel free to reach out.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-6">
            <a href={`mailto:${portfolioData.contact.email}`} className="flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors">
              <Mail className="h-5 w-5" />
              <span>{portfolioData.contact.email}</span>
            </a>
            <div className="flex items-center gap-4">
              {portfolioData.contact.social.map(social => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                  <social.icon className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
