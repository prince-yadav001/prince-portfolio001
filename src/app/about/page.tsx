"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AboutSection } from "@/components/about-section";
import { Footer } from "@/components/footer";

const queryClient = new QueryClient();

export default function AboutPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
        <main className="flex-grow">
          <AboutSection />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
