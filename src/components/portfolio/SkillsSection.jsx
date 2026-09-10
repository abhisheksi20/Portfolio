import React from "react";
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
} from "../ui/card";
import { Badge } from "../ui/badge";
import { portfolioData } from "../../data/portfolioData";
import { Wrench, Layout, Server, Database, Cloud } from "lucide-react";

export const SkillsSection = () => {
  const { skills } = portfolioData;

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Frontend":
        return <Layout className="h-4 w-4 text-sky-400" />;
      case "Backend & Systems":
        return <Server className="h-4 w-4 text-emerald-400" />;
      case "Databases & Storage":
        return <Database className="h-4 w-4 text-amber-400" />;
      case "DevOps & Cloud":
        return <Cloud className="h-4 w-4 text-purple-400" />;
      default:
        return <Wrench className="h-4 w-4 text-primary" />;
    }
  };

  return (
    <Section id="skills">
      <SectionHeader>
        <SectionBadge>
          <Wrench className="h-3 w-3" />
          <span>Technical Stack</span>
        </SectionBadge>
        <SectionTitle>Skills & Core Capabilities</SectionTitle>
        <SectionDescription>
          Tools and technologies I work with daily to engineer resilient, maintainable,
          and delightful software products.
        </SectionDescription>
      </SectionHeader>

      <SectionContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((group) => (
            <Card
              key={group.category}
              className="border-border/80 hover:border-border transition-all duration-200 bg-card/60"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center border border-border">
                    {getCategoryIcon(group.category)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{group.category}</CardTitle>
                    <CardDescription className="text-xs mt-0.5">
                      {group.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-2 rounded-lg bg-secondary/40 border border-border/50 text-xs transition-colors hover:bg-secondary/70 hover:border-border"
                    >
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <Badge
                        variant="tech"
                        className="text-[10px] px-1.5 py-0 border-border/40"
                      >
                        {skill.level}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionContent>
    </Section>
  );
};
