"use client";

import { Button } from "@/components/ui/button";
import { portfolioData } from "@/lib/data";
import { Download, ArrowRight, Code2, Mail } from "lucide-react";

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    // TODO: Implement resume download functionality
    console.log("Download resume functionality would be implemented here");
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Hi, I'm <span className="text-primary">{portfolioData.name}</span>
              </h1>
              <h2 className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-8">
                {portfolioData.title} & Tech Enthusiast
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-2xl">
                I craft exceptional digital experiences through clean code and innovative solutions. 
                Passionate about modern web technologies, React, TypeScript, and building products that matter.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button 
                  onClick={scrollToProjects}
                  data-testid="button-view-work"
                  size="lg"
                  className="font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={downloadResume}
                  data-testid="button-download-resume"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold transition-all duration-200"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              </div>

              <div className="flex space-x-6 mb-8">
                {portfolioData.contact.social.map(social => (
                     <a 
                     key={social.name}
                     href={social.url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     data-testid={`hero-social-${social.name.toLowerCase()}`}
                     className="text-gray-600 dark:text-gray-400 hover:text-primary transform hover:scale-110 transition-all duration-200"
                   >
                     <social.icon className="h-6 w-6" />
                   </a>
                ))}
                 <a 
                  href={`mailto:${portfolioData.contact.email}`}
                  data-testid="hero-social-email"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary transform hover:scale-110 transition-all duration-200"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <img 
                src="https://i.postimg.cc/nzvhZ05j/IMG-20250130-WA0002-removebg-preview-2.png" 
                alt="Professional developer portrait" 
                className="rounded-full w-80 h-80 object-cover shadow-2xl border-8 border-white dark:border-gray-700" 
              />
              <div className="absolute -bottom-4 -right-4 bg-green-500 text-white p-4 rounded-full shadow-lg">
                <Code2 className="text-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
