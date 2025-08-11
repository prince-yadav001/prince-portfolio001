"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HeroSection } from "@/components/herosection";
import { Footer } from "@/components/footer";

const queryClient = new QueryClient();

export default function PortfolioPage() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground">
        <main>
          <HeroSection />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
