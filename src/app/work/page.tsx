"use client";

import Link from "next/link";
import { Briefcase } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Footer } from "@/components/footer";

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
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

