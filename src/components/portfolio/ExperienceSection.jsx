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
import { Briefcase, CheckCircle2 } from "lucide-react";

export const ExperienceSection = () => {
  const { experiences } = portfolioData;

  return (
    <Section id="experience">
      <SectionHeader>
        <SectionBadge>
          <Briefcase className="h-3 w-3" />
          <span>Career Journey</span>
        </SectionBadge>
        <SectionTitle>Work Experience & Impact</SectionTitle>
        <SectionDescription>
          A proven history of building scalable solutions, mentoring engineers, and delivering
          mission-critical digital products.
        </SectionDescription>
      </SectionHeader>

      <SectionContent>
        <div className="relative border-l border-border/80 ml-3 md:ml-6 space-y-8 pl-6 md:pl-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative group">
              {/* Timeline marker dot */}
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 h-3 w-3 rounded-full bg-background border-2 border-primary group-hover:scale-125 transition-transform" />

              <Card className="bg-card/70 border-border/80 hover:border-border transition-all">
                <CardHeader className="pb-2">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                    <CardTitle className="text-lg text-foreground leading-snug">
                      {exp.role}
                    </CardTitle>
                    <Badge variant="tech" className="w-fit font-mono text-xs shrink-0 mt-0.5">
                      {exp.period}
                    </Badge>
                  </div>
                  <div className="text-sm font-medium text-primary/90 font-mono">
                    {exp.company}
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  <CardDescription className="text-sm">
                    {exp.description}
                  </CardDescription>

                  <ul className="space-y-1.5 pt-2">
                    {exp.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400/80 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </SectionContent>
    </Section>
  );
};
