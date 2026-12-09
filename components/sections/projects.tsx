"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/zippystarter/container";
import { ProjectImage } from "@/components/project-image";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { projects } from "@/lib/portfolio-data";
import Link from "next/link";
import { useGsapReady } from "@/components/gsap/gsap-provider";
import { InteractiveGrid } from "@/components/ui/interactive-grid";

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gsapReady = useGsapReady();

  useEffect(() => {
    if (!gsapReady || !sectionRef.current) return;

    let ctx: { revert: () => void } | null = null;

    async function animate() {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const el = sectionRef.current;
      if (!el) return;

      ctx = gsap.context(() => {
        // Section heading reveal
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".projects-header",
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play reverse play reverse",
          },
        });

        tl.fromTo(
          ".projects-title-line",
          { y: 60, opacity: 0, rotateX: -20 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.1, ease: "power4.out" }
        );        // Accent line grows
        tl.fromTo(
          ".projects-accent-line",
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 0.6, ease: "power2.out" }
        );

        // Description fades in
        tl.fromTo(
          ".projects-desc",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        );

        // Project cards animate in element-wise with scale + rotation
        const projectCards = gsap.utils.toArray(".project-card");
        projectCards.forEach((card: any) => {
          gsap.fromTo(
            card,
            {
              y: 80,
              opacity: 0,
              scale: 0.92,
              rotateX: 8,
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              rotateX: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                end: "bottom 15%",
                toggleActions: "play reverse play reverse",
              },
            }
          );
        });

        // Removed parallax to prevent image cropping and border overlap
      }, el);
    }

    animate();

    return () => {
      ctx?.revert();
    };
  }, [gsapReady]);

  return (
    <section
      id="projects"
      className="py-16 md:py-32 border-t border-border relative overflow-hidden flex flex-col bg-background"
    >
      <div className="opacity-50 pointer-events-none">
        <InteractiveGrid />
      </div>
      <div className="mx-auto max-w-7xl w-full flex-1 relative z-10 px-6">
        <div ref={sectionRef} className="relative z-10 pointer-events-none [&>*]:pointer-events-auto">
          <div className="projects-header flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <h2 className="text-4xl md:text-6xl font-display tracking-tighter mb-4" style={{ perspective: "400px" }}>
                <span className="projects-title-line block">SELECTED</span>
                <span className="projects-title-line block text-muted-foreground">WORKS</span>
              </h2>
              <div className="projects-accent-line h-1 w-24 bg-primary" style={{ transform: "scaleX(0)" }}></div>
            </div>
            <p className="projects-desc text-muted-foreground max-w-sm text-left" style={{ opacity: 0 }}>
              A collection of full-stack, AI-integrated, and production-ready
              applications.
            </p>
          </div>

          <div className="projects-grid grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ perspective: "1000px" }}>
            {projects.map((project, index) => {
              const isFeatured = index === 0 && projects.length % 2 === 1;
              const displayHost = project.link && project.link !== "#"
                ? project.link.replace(/^https?:\/\//, "")
                : `${project.title.toLowerCase()}.dev`;

              return (
                <div
                  key={index}
                  className={`project-card ${isFeatured ? "lg:col-span-2" : ""}`}
                  style={{ opacity: 0 }}
                >
                  <SpotlightCard className="h-full">
                    <Card
                      className={`p-0 gap-0 group bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 overflow-hidden rounded-none h-full ${
                        isFeatured ? "grid lg:grid-cols-12 items-stretch" : "flex flex-col"
                      }`}
                    >
                      <div className={`flex flex-col border-b ${isFeatured ? "lg:col-span-7 lg:border-b-0 lg:border-r" : ""} border-border/60 bg-background/40`}>
                        {/* Minimal browser-frame top bar */}
                        <div className="flex items-center justify-between px-3 py-2 border-b border-border/50 bg-background/70">
                          <div className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-red-500/60" />
                            <span className="size-2 rounded-full bg-yellow-500/60" />
                            <span className="size-2 rounded-full bg-green-500/60" />
                          </div>
                          <span className="font-mono text-[10px] text-muted-foreground truncate px-2 py-0.5 rounded bg-muted/40 border border-border/40">
                            {displayHost}
                          </span>
                          {isFeatured ? (
                            <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                              Featured
                            </span>
                          ) : (
                            <span className="w-8" />
                          )}
                        </div>
                        <div className="relative flex-1 overflow-hidden">
                          <ProjectImage
                            src={project.image}
                            alt={project.title}
                            className="project-card-image h-full border-b-0"
                          />
                        </div>
                      </div>

                      <div className={`flex flex-col justify-between gap-6 ${isFeatured ? "lg:col-span-5 p-6 lg:p-8" : "flex-1 p-6"}`}>
                        <div className="grid gap-4">
                          <CardHeader className="p-0 grid gap-3">
                            <CardTitle className="text-2xl font-display group-hover:text-primary transition-colors">
                              {project.title}
                            </CardTitle>
                            <div className="flex flex-wrap gap-2">
                              {project.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="secondary"
                                  className="font-mono text-xs"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </CardHeader>
                          <CardContent className="p-0">
                            <CardDescription className="text-base leading-relaxed">
                              {project.description}
                            </CardDescription>
                          </CardContent>
                        </div>
                        <CardFooter className="p-0 pt-4 border-t border-border/40 flex justify-between items-center mt-auto">
                          {project.link && project.link !== "#" && (
                            <Link
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-display flex items-center hover:text-primary transition-colors gap-2"
                            >
                              LIVE DEMO <ExternalLink className="size-3" />
                            </Link>
                          )}
                          <Link
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-display flex items-center hover:text-primary transition-colors gap-2"
                          >
                            CODE <Github className="size-3" />
                          </Link>
                        </CardFooter>
                      </div>
                    </Card>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
      </div>
      </div>
    </section>
  );
}
