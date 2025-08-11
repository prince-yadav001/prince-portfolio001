"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Wand2,
  ExternalLink,
  Github,
  Menu,
  X
} from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContentRewriter } from "@/components/content-rewriter";
import { Footer } from "@/components/footer";

type RewriterState = {
  isOpen: boolean;
  content: string;
  onRewrite: (newContent: string) => void;
};

export default function ProjectsPage() {
  const [projectDescriptions, setProjectDescriptions] = useState(
    Object.fromEntries(portfolioData.projects.map(p => [p.title, p.description]))
  );

  const [rewriterState, setRewriterState] = useState<RewriterState>({
    isOpen: false,
    content: "",
    onRewrite: () => {},
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const openRewriter = (content: string, onRewrite: (newContent:string) => void) => {
    setRewriterState({ isOpen: true, content, onRewrite });
  };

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
            <Link href="/work" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Work</Link>
            <Link href="/projects" className="text-sm font-medium text-primary">Projects</Link>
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
                <Link href="/work" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Work</Link>
                <Link href="/projects" className="text-sm font-medium text-primary" onClick={toggleMenu}>Projects</Link>
                <Link href="/#blog" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Blog</Link>
                <Link href="/contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary" onClick={toggleMenu}>Contact</Link>
            </nav>
          </div>
        )}
      </header>

      <main className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20 flex-grow">
        <section id="projects" className="space-y-12">
          <h2 className="text-3xl font-bold tracking-tight text-center font-headline">Projects</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {portfolioData.projects.map((project, index) => (
              <Card key={index} className="flex flex-col overflow-hidden shadow-md transition-shadow hover:shadow-xl">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="h-48 w-full object-cover"
                  data-ai-hint={project.imageHint}
                />
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <div className="relative mt-2">
                    <CardDescription>{projectDescriptions[project.title]}</CardDescription>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute -top-2 -right-2 h-7 w-7"
                        onClick={() => openRewriter(projectDescriptions[project.title] || '', (newDesc) => setProjectDescriptions(prev => ({...prev, [project.title]: newDesc})))}
                      >
                      <Wand2 className="h-4 w-4" />
                       <span className="sr-only">Rewrite with AI</span>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <div className="flex items-center gap-4 border-t bg-secondary/30 p-4">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                     <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                       <Github className="mr-2 h-4 w-4" /> Source
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <ContentRewriter
        open={rewriterState.isOpen}
        onOpenChange={(isOpen) => setRewriterState((prev) => ({ ...prev, isOpen }))}
        originalContent={rewriterState.content}
        onContentRewritten={rewriterState.onRewrite}
      />
      <Footer />
    </div>
  );
}
