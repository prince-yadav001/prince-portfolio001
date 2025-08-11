"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

const queryClient = new QueryClient();

export default function ContactPage() {
  return (
    <QueryClientProvider client={queryClient}>
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-16">
      <main className="flex-grow">
        <ContactSection />
      </main>
      <Footer />
    </div>
    </QueryClientProvider>
  );
}
