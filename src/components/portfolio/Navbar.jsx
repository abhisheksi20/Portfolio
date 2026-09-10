import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { portfolioData } from "../../data/portfolioData";
import { Menu, X, ArrowUpRight, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "subtle-glass border-b border-border/80 shadow-md py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-foreground font-semibold tracking-tight transition-colors"
        >
          <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center border border-border group-hover:border-primary/50 transition-colors">
            <Terminal className="h-4 w-4 text-primary transition-transform group-hover:scale-110" />
          </div>
          <span className="text-base font-bold font-mono tracking-wider">
            {portfolioData.personal.name}
            <span className="text-primary/70">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/60 bg-secondary/30 px-3 py-1 subtle-glass">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/70 rounded-full transition-all duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <GithubIcon className="h-4 w-4" />
            </Button>
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <LinkedinIcon className="h-4 w-4" />
            </Button>
          </a>
          <a href="#contact">
            <Button size="sm" className="gap-1.5 font-medium text-xs h-8">
              Let's Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden subtle-glass border-b border-border p-5 animate-in slide-in-from-top-2">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-border/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="h-8 gap-1 text-xs">
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </Button>
                </a>
                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="h-8 gap-1 text-xs">
                    <LinkedinIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </Button>
                </a>
              </div>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                <Button size="sm" className="h-8 text-xs">
                  Contact
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
