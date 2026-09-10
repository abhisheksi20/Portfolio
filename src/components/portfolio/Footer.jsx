import React from "react";
import { portfolioData } from "../../data/portfolioData";
import { ArrowUp, Terminal } from "lucide-react";
import { Button } from "../ui/button";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/80 bg-background/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand & Stack */}
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-lg bg-secondary flex items-center justify-center border border-border">
            <Terminal className="h-3.5 w-3.5 text-primary" />
          </div>
          <div className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {portfolioData.personal.name}
            </span>{" "}
            © {new Date().getFullYear()} • Crafted with React, Tailwind & shadcn UI
          </div>
        </div>

        {/* Quick Back to Top */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-muted-foreground/80">
            Designed for performance & clarity
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            className="h-8 w-8 rounded-full border-border/70 text-muted-foreground hover:text-foreground"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </footer>
  );
};
