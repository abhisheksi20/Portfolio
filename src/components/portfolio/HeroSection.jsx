import React, { useState } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { portfolioData } from "../../data/portfolioData";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react";

export const HeroSection = () => {
  const [copied, setCopied] = useState(false);
  const { personal, stats } = portfolioData;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background subtle craft accents */}
      <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-full flex flex-col space-y-6">
            {/* Availability Badge */}
            {personal.status.isAvailable && (
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="gap-2 px-3 py-1 bg-secondary/40 border-border text-foreground/90 font-mono text-xs rounded-full shadow-sm"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  {personal.status.text}
                </Badge>
              </div>
            )}

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Crafting modern,{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground">
                  resilient software
                </span>{" "}
                with precision.
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed" dangerouslySetInnerHTML={{ __html: portfolioData.personal.bio }}>
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#projects">
                <Button size="lg" className="gap-2 shadow-md">
                  View Projects
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </a>

              <Button
                variant="outline"
                size="lg"
                onClick={handleCopyEmail}
                className="gap-2 font-mono text-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{personal.email}</span>
                  </>
                )}
              </Button>

              <a href="#contact">
                <Button variant="ghost" size="lg" className="gap-1.5 text-muted-foreground hover:text-foreground">
                  Get in Touch
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 border-t border-border/60 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-bold font-mono text-foreground tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>


        </div>
      </div>
    </section>
  );
};
