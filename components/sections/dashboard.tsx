"use client";

import { useEffect, useState, useRef } from "react";
import useSWR from "swr";
import { Music, Code2, Github } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { useGsapReady } from "@/components/gsap/gsap-provider";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useTheme } from "next-themes";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

// Static sample content for the music card; no Spotify account is required.
const sampleTrack = {
  title: "Starboy",
  artist: "The Weeknd, Daft Punk",
  albumImageUrl: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e024718e2b124f79258be7bc452",
  songUrl: "https://open.spotify.com/track/7MXVkk9YMctZqd1Srtv4MB",
};

export function Dashboard() {
  const { data: wakatime } = useSWR("/api/wakatime", fetcher, { refreshInterval: 60000 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const githubScrollRef = useRef<HTMLDivElement>(null);
  const gsapReady = useGsapReady();
  const { theme } = useTheme();

  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Check on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);



  // Wrap the SVG in a scrollable container and scroll to the right
  useEffect(() => {
    if (!githubScrollRef.current) return;

    let scrollInterval: NodeJS.Timeout;
    
    const observer = new MutationObserver(() => {
      if (!githubScrollRef.current) return;
      
      const svg = githubScrollRef.current.querySelector("svg");
      const footer = githubScrollRef.current.querySelector("footer");
      
      if (svg && footer && !svg.parentElement?.classList.contains("svg-scroller")) {
        // Create a scrollable wrapper just for the SVG
        const wrapper = document.createElement("div");
        wrapper.className = "svg-scroller overflow-x-auto pb-4 w-full flex justify-start md:justify-end [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]";
        
        // Force the SVG to maintain a readable size so it can scroll horizontally on smaller screens.
        svg.style.minWidth = "750px";
        
        // Move the SVG into the wrapper
        svg.parentNode?.insertBefore(wrapper, svg);
        wrapper.appendChild(svg);
        
        // Add some margin to the footer so it looks nice
        footer.classList.add("mt-4", "px-2");
        
        // Now force the wrapper to scroll to the right
        scrollInterval = setInterval(() => {
          wrapper.scrollLeft = wrapper.scrollWidth;
        }, 500);
        
        setTimeout(() => clearInterval(scrollInterval), 5000);
      }
    });

    observer.observe(githubScrollRef.current, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      clearInterval(scrollInterval);
    };
  }, []);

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
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "restart reverse restart reverse", // Bulletproof re-rendering from any direction
          },
        });

        // Title sleek entrance
        tl.fromTo(
          ".dashboard-title",
          { y: 30, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
          { y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power4.out" }
        )
        // Cards stagger in with a subtle premium 3D tilt
        .fromTo(
          ".dashboard-card",
          { y: 60, opacity: 0, rotationX: 15, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            scale: 1,
            duration: 1,
            stagger: 0.15,
            ease: "expo.out",
          },
          "-=0.6"
        )
        // Inner card content softly fades up
        .fromTo(
          ".dashboard-content",
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.05,
            ease: "power3.out",
          },
          "-=0.8"
        );
      }, el);
    }

    animate();

    return () => {
      ctx?.revert();
    };
  }, [gsapReady]);

  return (
    <section id="dashboard" className="py-12 md:py-24 border-t border-border relative overflow-hidden flex flex-col bg-background">
      <div className="mx-auto max-w-7xl w-full px-6 flex-1 relative z-10 pointer-events-none">
        <div ref={sectionRef} className="relative z-10 pointer-events-none [&>*]:pointer-events-auto">
          <h2
            className="dashboard-title text-4xl font-display mb-12 uppercase"
            style={{ opacity: 0 }}
          >
            Live Dashboard
          </h2>

          <div className="dashboard-grid grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="md:col-span-1 flex flex-col gap-4 sm:gap-6">
              {/* Sample music card */}
              <SpotlightCard className="dashboard-card border border-border/50 bg-card/30 backdrop-blur-sm p-4 sm:p-6 relative overflow-hidden group hover:bg-card/40 hover:border-primary/40 transition-colors" style={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <h3 className="font-mono text-sm text-muted-foreground flex items-center gap-2">
                    <Music className="size-4" /> 
                    RECENTLY PLAYED
                  </h3>
                </div>

                <a href={sampleTrack.songUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 relative z-10 hover:opacity-80 transition-opacity">
                  <img
                    src={sampleTrack.albumImageUrl}
                    alt="Starboy album cover"
                    width={64}
                    height={64}
                    className="size-12 sm:size-16 shrink-0 object-cover border border-border/50 shadow-lg"
                  />
                  <div className="flex min-w-0 flex-col">
                    <span className="font-bold text-base sm:text-lg truncate leading-tight">{sampleTrack.title}</span>
                    <span className="text-xs sm:text-sm text-muted-foreground truncate">{sampleTrack.artist}</span>
                  </div>
                </a>
                <div className="absolute -top-10 -right-10 size-40 bg-primary/10 rounded-full blur-[50px] pointer-events-none"></div>
              </SpotlightCard>

              {/* WakaTime Card */}
              <SpotlightCard className="dashboard-card border border-border/50 bg-card/30 backdrop-blur-sm p-4 sm:p-6 relative overflow-hidden flex-1 group hover:bg-card/40 hover:border-primary/40 transition-colors" style={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <h3 className="font-mono text-sm text-muted-foreground flex items-center gap-2">
                    <Code2 className="size-4" /> 
                    ALL-TIME CODING
                  </h3>
                  <span className="text-[10px] text-muted-foreground font-mono hidden sm:inline-block">
                    since 1 Dec 2026
                  </span>
                </div>
                
                <div className="relative z-10">
                  {wakatime && !wakatime.error ? (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-2xl sm:text-3xl font-bold tracking-tighter text-primary">{wakatime.human_readable_total_including_other_language || wakatime.human_readable_total || "0 hrs"}</span>
                      </div>
                      <div className="space-y-3">
                        {wakatime.languages?.slice(0, 3).map((lang: any) => (
                          <div key={lang.name} className="flex flex-col gap-1">
                            <div className="flex justify-between text-[10px] sm:text-xs font-mono">
                              <span>{lang.name}</span>
                              <span className="text-muted-foreground">{lang.text}</span>
                            </div>
                            <div className="h-1 sm:h-1.5 w-full bg-muted/30 overflow-hidden">
                              <div 
                                className="h-full bg-primary" 
                                style={{ width: `${lang.percent}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground font-mono animate-pulse">
                      {wakatime?.error === "No API Key" ? "API Key required..." : "Connecting to WakaTime..."}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </div>

            {/* GitHub Card */}
            <SpotlightCard className="dashboard-card md:col-span-2 border border-border/50 bg-card/30 backdrop-blur-sm p-4 sm:p-6 relative overflow-hidden group hover:bg-card/40 hover:border-primary/40 transition-colors flex flex-col" style={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-6 relative z-10">
                <h3 className="font-mono text-sm text-muted-foreground flex items-center gap-2">
                  <Github className="size-4" /> 
                  CONTRIBUTIONS
                </h3>
                <a href="https://github.com/shauryasingh0302" target="_blank" rel="noreferrer" className="text-[10px] sm:text-xs font-mono text-primary hover:underline">
                  @shauryasingh0302
                </a>
              </div>

              <div ref={githubScrollRef} className="relative z-10 flex-1 flex flex-col justify-center w-full pb-4">
                <div className="w-full p-2 sm:p-6 border border-border/30 bg-background/50 flex flex-col justify-center min-h-[200px]">
                  {mounted ? (
                    <GitHubCalendar 
                      username="shauryasingh0302" 
                      colorScheme={theme === "dark" ? "dark" : "light"}
                      theme={{
                        light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
                        dark: ['#1e1e1e', '#0e4429', '#006d32', '#26a641', '#39d353'],
                      }}
                      fontSize={12}
                      blockSize={12}
                      blockMargin={4}
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-muted-foreground animate-pulse text-sm">
                      Loading contributions...
                    </div>
                  )}
                </div>
              </div>
              
              <div className="absolute -bottom-20 -left-20 size-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
