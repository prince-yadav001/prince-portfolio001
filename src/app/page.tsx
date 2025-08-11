"use client";

import { useState } from "react";
import {
  Briefcase,
  GraduationCap,
  Wand2,
  Github,
} from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ContentRewriter } from "@/components/content-rewriter";
import { HeroSection } from "@/components/herosection";
import { ProjectsPage } from "@/components/projects-section";
import { WorkPage } from "@/components/work-section";
import { AboutSection } from "@/components/about-section";
import { BlogSection } from "@/components/blog-section";
import { ContactSection } from "@/components/contact-section";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Footer } from "@/components/footer";
import Link from "next/link";

type RewriterState = {
  isOpen: boolean;
  content: string;
  onRewrite: (newContent: string) => void;
};

const queryClient = new QueryClient();

export default function PortfolioPage() {
  const [bio, setBio] = useState(portfolioData.bio);
  
  const [rewriterState, setRewriterState] = useState<RewriterState>({
    isOpen: false,
    content: "",
    onRewrite: () => {},
  });
  
  const openRewriter = (content: string, onRewrite: (newContent:string) => void) => {
    setRewriterState({ isOpen: true, content, onRewrite });
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <HeroSection />
          <AboutSection />

          <div className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20">
              <section id="bio" className="text-center">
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
                      <Link href="/contact">Contact Me</Link>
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
              
              <WorkPage />

              <Separator className="my-16" />

              <ProjectsPage />

              <Separator className="my-16" />
              
              <BlogSection />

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
          </div>
          <ContactSection />
        </main>
        
        <Footer />

        <ContentRewriter
          open={rewriterState.isOpen}
          onOpenChange={(isOpen) => setRewriterState((prev) => ({ ...prev, isOpen }))}
          originalContent={rewriterState.content}
          onContentRewritten={rewriterState.onRewrite}
        />
      </div>
    </QueryClientProvider>
  );
}
