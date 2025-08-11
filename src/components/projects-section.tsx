"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Wand2,
  ExternalLink,
  Github,
  Code2
} from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContentRewriter } from "@/components/content-rewriter";

type RewriterState = {
  isOpen: boolean;
  content: string;
  onRewrite: (newContent: string) => void;
};

const filterCategories = [
    { key: "all", label: "All Projects" },
    { key: "next.js", label: "Next.js" },
    { key: "react", label: "React" },
    { key: "fullstack", label: "Full Stack" },
];

export function ProjectsPage() {
    const [activeFilter, setActiveFilter] = useState("all");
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

    const filteredProjects = portfolioData.projects.filter(project => {
        if (activeFilter === "all") return true;
        return project.tags.map(t => t.toLowerCase()).includes(activeFilter);
    });

  return (
    <>
        <section id="projects" className="space-y-12">
          <h2 className="text-3xl font-bold tracking-tight text-center font-headline">Projects</h2>
          
          <div className="flex justify-center mb-12">
            <div className="relative">
                <select
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
                className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-primary appearance-none cursor-pointer min-w-48"
                >
                {filterCategories.map(category => (
                    <option key={category.key} value={category.key}>
                    {category.label}
                    </option>
                ))}
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                </div>
            </div>
            </div>

          <div className="grid gap-8 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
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

      <ContentRewriter
        open={rewriterState.isOpen}
        onOpenChange={(isOpen) => setRewriterState((prev) => ({ ...prev, isOpen }))}
        originalContent={rewriterState.content}
        onContentRewritten={rewriterState.onRewrite}
      />
    </>
  );
}