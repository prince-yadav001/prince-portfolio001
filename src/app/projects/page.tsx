"use client";

import { ProjectsPage as ProjectsSection } from "@/components/projects-section";
import { Footer } from "@/components/footer";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
      <main className="container mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-20 flex-grow">
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
