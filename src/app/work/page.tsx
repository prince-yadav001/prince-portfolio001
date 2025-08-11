"use client";

import Link from "next/link";
import { Briefcase, Code2, Menu, X } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/footer";

export default function WorkPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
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
            <Link href="/work" className="text-sm font-medium text-primary">Work</Link>
            <Link href="/projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Projects</Link>
            <Link href="/#blog" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Blog</Link>
            <Link href="/contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Contact</Link>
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
              <Link href="/work" className="text-sm font-medium text-primary" onClick={toggleMenu}>Work</Link>
              <Link href="/projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Projects</Link>
              <Link href="/#blog" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Blog</Link>
              <Link href="/contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Contact</Link>
            </nav>
          </div>
        )}
      </header>

      <main className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20 flex-grow">
        <section id="work" className="space-y-12">
          <h2 className="text-3xl font-bold tracking-tight text-center font-headline">Work History</h2>
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-border before:md:mx-auto">
            {portfolioData.workHistory.map((job, index) => (
              <div key={index} className="relative flex items-start pl-12 md:pl-0">
                <div className="absolute left-5 top-1 -translate-x-1/2 rounded-full bg-primary p-2 md:left-1/2">
                    <Briefcase className="h-5 w-5 text-primary-foreground" />
                </div>
                <Card className={`w-full md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:ml-auto md:mr-[2rem]' : 'md:mr-auto md:ml-[2rem]'}`}>
                  <CardHeader>
                    <CardTitle>{job.role}</CardTitle>
                    <CardDescription className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                      <span>{job.company}</span>
                      <span className="hidden sm:block">•</span>
                      <span>{job.period}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{job.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
