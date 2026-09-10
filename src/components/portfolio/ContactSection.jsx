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
import { Button } from "../ui/button";
import { portfolioData } from "../../data/portfolioData";
import {
  Mail,
  Check,
  Copy,
  Send,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../ui/icons";

export const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { personal } = portfolioData;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setFormSubmitted(false);
    }, 4000);
  };

  return (
    <Section id="contact" className="pb-24">
      <SectionHeader align="center">
        <SectionBadge>
          <Sparkles className="h-3 w-3" />
          <span>Get In Touch</span>
        </SectionBadge>
        <SectionTitle>Let's Build Something Meaningful</SectionTitle>
        <SectionDescription className="mx-auto">
          Whether you have an upcoming product launch, architecture question, or want to explore
          a potential opportunity, my inbox is always open.
        </SectionDescription>
      </SectionHeader>

      <SectionContent>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info & Quick Copy */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="bg-card/70 border-border/80">
              <CardHeader>
                <CardTitle className="text-xl">Direct Channels</CardTitle>
                <CardDescription>
                  Preferred mode of communication is email, followed by LinkedIn.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Location */}
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center border border-border shrink-0">
                    <MapPin className="h-4 w-4 text-foreground/80" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Location</div>
                    <div>{personal.location}</div>
                  </div>
                </div>

                {/* Email Box */}
                <div className="p-3 rounded-lg bg-secondary/50 border border-border space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-muted-foreground flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" />
                      Email Address
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-primary hover:underline"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-sm font-semibold text-foreground break-all">
                    {personal.email}
                  </div>
                </div>

                {/* Direct Mailto Button */}
                <a href={`mailto:${personal.email}`} className="block w-full">
                  <Button variant="outline" className="w-full gap-2 text-xs font-mono">
                    <Mail className="h-3.5 w-3.5" />
                    Open Default Email Client
                  </Button>
                </a>
              </CardContent>

              {/* Social Channels */}
              <CardFooter className="pt-2 border-t border-border/50 flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono">Socials</span>
                <div className="flex items-center gap-2">
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                  >
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <GithubIcon className="h-4 w-4" />
                    </Button>
                  </a>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                  >
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <LinkedinIcon className="h-4 w-4" />
                    </Button>
                  </a>
                  <a
                    href={personal.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter Profile"
                  >
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <TwitterIcon className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </CardFooter>
            </Card>
          </div>

          {/* Right: Interactive Message Form */}
          <div className="lg:col-span-7">
            <Card className="bg-card/70 border-border/80">
              <CardHeader>
                <CardTitle className="text-xl">Send a Message</CardTitle>
                <CardDescription>
                  Drop a message and I'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {formSubmitted ? (
                  <div className="p-8 text-center space-y-3 bg-secondary/30 rounded-xl border border-border">
                    <div className="h-10 w-10 mx-auto rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <Check className="h-5 w-5" />
                    </div>
                    <h4 className="text-base font-semibold text-foreground">Message Received!</h4>
                    <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                      Thank you for reaching out. I'll review your note and respond as soon as possible.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-foreground/90 font-mono">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Alex Doe"
                          className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-foreground text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring focus:border-border"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-foreground/90 font-mono">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="alex@example.com"
                          className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-foreground text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring focus:border-border"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-foreground/90 font-mono">
                        Message or Project Brief
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell me about your project, timeline, or idea..."
                        className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-foreground text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-ring focus:border-border resize-none"
                      />
                    </div>

                    <Button type="submit" className="w-full gap-2 font-medium">
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
};
