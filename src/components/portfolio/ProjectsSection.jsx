import React, { useState } from "react";
import {
  Section,
  SectionHeader,
  SectionBadge,
  SectionTitle,
  SectionDescription,
  SectionContent,
} from "../ui/section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { portfolioData } from "../../data/portfolioData";
import { ExternalLink, Sparkles, FolderGit2 } from "lucide-react";
import { GithubIcon } from "../ui/icons";

export const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { projects } = portfolioData;

  const categories = ["all", "Backend", "Full-Stack", "Frontend"];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <Section id="projects">
      <SectionHeader>
        <SectionBadge>
          <FolderGit2 className="h-3 w-3" />
          <span>Engineering Portfolio</span>
        </SectionBadge>
        <SectionTitle>Featured Projects & Systems</SectionTitle>
        <SectionDescription>
          A selection of production-ready applications, open-source utilities, and
          distributed architectures built with focus on speed, accessibility, and clean code.
        </SectionDescription>
      </SectionHeader>

      <SectionContent>
        {/* Category Tabs following composition pattern */}
        <Tabs
          defaultValue="all"
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          className="mb-8"
        >
          <div className="flex justify-start sm:justify-end mb-6">
            <TabsList>
              {categories.map((cat) => (
                <TabsTrigger key={cat} value={cat}>
                  {cat === "all" ? "All Works" : cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value={selectedCategory}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <Card
                  key={project.id}
                  className="group relative flex flex-col justify-between hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-b from-card to-card/70"
                >
                  <div>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
                          {project.category}
                        </span>
                        {project.featured && (
                          <Badge variant="tech" className="gap-1 border-primary/20 text-primary">
                            <Sparkles className="h-3 w-3" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="group-hover:text-primary transition-colors text-xl">
                        {project.title}
                      </CardTitle>
                      <p className="text-xs font-medium text-foreground/80 font-mono mt-1">
                        {project.tagline}
                      </p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <CardDescription>{project.description}</CardDescription>

                      {/* Performance Metric Pill */}
                      {project.metrics && (
                        <div className="py-1.5 px-3 rounded-md bg-secondary/60 border border-border/60 text-[11px] font-mono text-muted-foreground">
                          {project.metrics}
                        </div>
                      )}

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.map((t) => (
                          <Badge key={t} variant="tech">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </div>

                  {/* Actions / Links Footer */}
                  <CardFooter className="pt-3 border-t border-border/50 justify-between">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View Source Code"
                      >
                        <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
                          <GithubIcon className="h-3.5 w-3.5" />
                          Source
                        </Button>
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Launch Live Application"
                      >
                        <Button size="sm" className="h-8 gap-1.5 text-xs">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </Button>
                      </a>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </SectionContent>
    </Section>
  );
};
