
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HeroSection } from "@/components/herosection";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Footer } from "@/components/footer";

const queryClient = new QueryClient();

export default function PortfolioPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <HeroSection />
          <TestimonialsSection />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
