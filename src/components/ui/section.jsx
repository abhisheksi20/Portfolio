import * as React from "react";
import { cn } from "../../lib/utils";

const Section = React.forwardRef(({ className, id, children, ...props }, ref) => (
  <section
    ref={ref}
    id={id}
    className={cn("py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative", className)}
    {...props}
  >
    {children}
  </section>
));
Section.displayName = "Section";

const SectionHeader = React.forwardRef(({ className, align = "left", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col mb-12 space-y-3",
      align === "center" && "items-center text-center",
      className
    )}
    {...props}
  />
));
SectionHeader.displayName = "SectionHeader";

const SectionBadge = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider uppercase border border-border bg-secondary/50 text-muted-foreground w-fit",
      className
    )}
    {...props}
  />
));
SectionBadge.displayName = "SectionBadge";

// eslint-disable-next-line jsx-a11y/heading-has-content
const SectionTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn("text-3xl sm:text-4xl font-bold tracking-tight text-foreground", className)}
    {...props}
  />
));
SectionTitle.displayName = "SectionTitle";

const SectionDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-base text-muted-foreground max-w-2xl leading-relaxed", className)}
    {...props}
  />
));
SectionDescription.displayName = "SectionDescription";

const SectionContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full", className)} {...props} />
));
SectionContent.displayName = "SectionContent";

export {
  Section,
  SectionHeader,
  SectionBadge,
  SectionTitle,
  SectionDescription,
  SectionContent,
};
