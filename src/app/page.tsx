"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  Mail,
  Wand2,
  ExternalLink,
  Github,
  Code2
} from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ContentRewriter } from "@/components/content-rewriter";

type RewriterState = {
  isOpen: boolean;
  content: string;
  onRewrite: (newContent: string) => void;
};

export default function PortfolioPage() {
  const [bio, setBio] = useState(portfolioData.bio);
  const [projectDescriptions, setProjectDescriptions] = useState(
    Object.fromEntries(portfolioData.projects.map(p => [p.title, p.description]))
  );

  const [rewriterState, setRewriterState] = useState<RewriterState>({
    isOpen: false,
    content: "",
    onRewrite: () => {},
  });

  const openRewriter = (content: string, onRewrite: (newContent:string) => void) => {
    setRewriterState({ isOpen: true, content, onRewrite });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <Link href="#" className="flex items-center gap-2 font-bold">
            <Code2 className="h-6 w-6 text-primary" />
            <span>{portfolioData.name}</span>
          </Link>
          <nav className="hidden items-center gap-4 md:flex">
            <a href="#work" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Work</a>
            <a href="#projects" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Projects</a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20">
        <section id="about" className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">
            {portfolioData.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-foreground sm:text-xl md:text-2xl">
            {portfolioData.title}
          </p>
          <div className="relative mx-auto mt-6 max-w-2xl">
            <p className="text-muted-foreground">{bio}</p>
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-2 -right-2 h-7 w-7"
              onClick={() => openRewriter(bio, setBio)}
            >
              <Wand2 className="h-4 w-4" />
              <span className="sr-only">Rewrite with AI</span>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild>
              <a href="#contact">Contact Me</a>
            </Button>
            <Button variant="outline" asChild>
              <a href={portfolioData.githubRepoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4"/>
                View Source
              </a>
            </Button>
          </div>
        </section>

        <Separator className="my-16" />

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

        <Separator className="my-16" />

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

        <Separator className="my-16" />
        
        <section id="education-skills" className="grid gap-16 md:grid-cols-2">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold tracking-tight text-center font-headline">Education</h2>
              {portfolioData.education.map((edu, index) => (
                <div key={index} className="flex gap-4">
                  <div className="mt-1">
                    <div className="rounded-full bg-primary p-2">
                      <GraduationCap className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">{edu.institution}</h3>
                    <p className="text-muted-foreground">{edu.degree}</p>
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
                <h2 className="text-3xl font-bold tracking-tight text-center font-headline">Skills</h2>
                <div className="flex flex-wrap gap-2 justify-center">
                    {portfolioData.skills.map((skill) => (
                        <Badge key={skill} variant="default" className="text-sm px-3 py-1 shadow-sm">{skill}</Badge>
                    ))}
                </div>
            </div>
        </section>

        <Separator className="my-16" />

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
      
      <footer className="border-t bg-secondary/30">
        <div className="container mx-auto max-w-5xl px-4 py-6 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {portfolioData.name}. All Rights Reserved.</p>
            <p className="mt-1">
              Original portfolio code available at <a href={portfolioData.githubRepoUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">GitHub</a>.
            </p>
        </div>
      </footer>

      <ContentRewriter
        open={rewriterState.isOpen}
        onOpenChange={(isOpen) => setRewriterState((prev) => ({ ...prev, isOpen }))}
        originalContent={rewriterState.content}
        onContentRewritten={rewriterState.onRewrite}
      />
    </div>
  );
}
