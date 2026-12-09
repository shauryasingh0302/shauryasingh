"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowRight, FileText } from "lucide-react";
import { Container } from "@/components/zippystarter/container";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL } from "@/lib/portfolio-data";
import { useGsapReady } from "@/components/gsap/gsap-provider";
import { ParticleNetwork } from "@/components/ui/particle-network";

function TerminalResponse({ text, onUpdate, onFinish }: { text: string; onUpdate?: () => void; onFinish?: () => void }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!text || text === "...") {
      setDisplayedText(text);
      onUpdate?.();
      return;
    }
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) {
        clearInterval(interval);
        onFinish?.();
      }
    }, 15);
    return () => clearInterval(interval);
  }, [text, onFinish]);

  useEffect(() => {
    onUpdate?.();
  }, [displayedText, onUpdate]);

  return <span>{displayedText}</span>;
}

export function Hero() {
  const [terminalValue, setTerminalValue] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<{ command: string; response: string }[]>([]);
  const terminalInputRef = useRef<HTMLInputElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const terminalContainerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [terminalReady, setTerminalReady] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Stable callback to prevent TerminalResponse re-rendering when typing
  const scrollToBottom = useCallback(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, []);

  const handleTypingFinish = useCallback(() => {
    setIsTyping(false);
    scrollToBottom();
  }, [scrollToBottom]);

  // Ensure terminal stays scrolled to the bottom after new output or prompt mounts
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      scrollToBottom();
    });
    return () => cancelAnimationFrame(id);
  }, [terminalHistory, isProcessing, isTyping, scrollToBottom]);
  const gsapReady = useGsapReady();

  // GSAP entrance animation for hero content
  useEffect(() => {
    if (!gsapReady || !heroContentRef.current) return;

    let ctx: { revert: () => void } | null = null;

    async function runAnimation() {
      const gsap = (await import("gsap")).default;
      const el = heroContentRef.current;
      if (!el) return;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // Badge slides in from left
        tl.fromTo(
          ".hero-badge",
          { x: -40, opacity: 0, scale: 0.9 },
          { x: 0, opacity: 1, scale: 1, duration: 0.8 },
          0.2
        );

        // Heading lines stagger in with clip-path reveal
        tl.fromTo(
          ".hero-heading-line",
          { y: 80, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            stagger: 0.15,
          },
          0.3
        );

        // Description paragraph fades up
        tl.fromTo(
          ".hero-desc",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.9
        );

        // CTA buttons scale up
        tl.fromTo(
          ".hero-cta",
          { y: 20, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          1.1
        );

        // Terminal window slides in from right
        tl.fromTo(
          ".hero-terminal",
          { x: 60, opacity: 0, scale: 0.95 },
          { x: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
          0.5
        );
      }, el);
    }

    runAnimation();

    return () => {
      ctx?.revert();
    };
  }, [gsapReady]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    // Wait for the boot sequence animation to finish before showing the interactive prompt
    const timer = setTimeout(() => setTerminalReady(true), 4500);
    return () => clearTimeout(timer);
  }, []);



  useEffect(() => {
    if (!heroVisible || !terminalReady) return;
    // Do not auto-focus on mobile to prevent the page from scrolling down and keyboard from opening
    if (window.innerWidth >= 768) {
      terminalInputRef.current?.focus({ preventScroll: true });
    }
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.length !== 1) return;
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
      terminalInputRef.current?.focus();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [heroVisible, terminalReady]);

  // Auto-center terminal on mobile when 70% visible after 1 second
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;
    
    const container = terminalContainerRef.current;
    if (!container) return;
    
    let timeoutId: NodeJS.Timeout;
    
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        timeoutId = setTimeout(() => {
          const lenis = (window as any).lenis;
          if (lenis && typeof lenis.scrollTo === 'function') {
            lenis.scrollTo(container, { offset: -(window.innerHeight / 2 - container.offsetHeight / 2), duration: 1.2 });
          } else {
            container.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 1000);
      } else {
        clearTimeout(timeoutId);
      }
    }, { threshold: 0.7 });
    
    observer.observe(container);
    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  const submitTerminalCommand = async (rawCmd: string) => {
    if (isProcessing || isTyping) return;
    const cmd = rawCmd.trim();
    if (!cmd) return;

    if (cmd.toLowerCase() === "clear") {
      setTerminalHistory([]);
      setTerminalValue("");
      return;
    }

    // Immediately push user command
    setTerminalHistory((prev) => [...prev, { command: cmd, response: "" }]);
    setTerminalValue("");
    setIsProcessing(true);
    setIsTyping(true);

    // Hardcoded instant responses
    const lowerCmd = cmd.toLowerCase();
    if (lowerCmd.includes("email") || lowerCmd.includes("contact")) {
      setTerminalHistory((prev) => {
        const newHist = [...prev];
        newHist[newHist.length - 1].response = CONTACT_EMAIL;
        return newHist;
      });
      setIsProcessing(false);
      return;
    }
    if (lowerCmd === "help") {
      setTerminalHistory((prev) => {
        const newHist = [...prev];
        newHist[newHist.length - 1].response = "available: contact, help, clear — or ask a question!";
        return newHist;
      });
      setIsProcessing(false);
      return;
    }

    // Auto-scroll when command is submitted
    setTimeout(() => {
      if (terminalBodyRef.current) {
        terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
      }
    }, 10);

    try {
      setIsProcessing(true);

      const res = await fetch("/api/groq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cmd }),
      });

      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      
      setTerminalHistory((prev) => {
        const newHist = [...prev];
        newHist[newHist.length - 1].response = data.response || "No response.";
        return newHist;
      });
    } catch (err) {
      setTerminalHistory((prev) => {
        const newHist = [...prev];
        newHist[newHist.length - 1].response = "Error connecting to AI.";
        return newHist;
      });
    } finally {
      setIsProcessing(false);
      setTimeout(() => {
        if (terminalInputRef.current) {
          terminalInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 50);
    }
  };

  const handleTerminalKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || isProcessing) return;
    await submitTerminalCommand(terminalValue);
  };

  return (
    <div ref={heroRef}>
    <Container
      wrapperClassName="relative pt-20 pb-10 md:pt-28 md:pb-16 overflow-hidden"
      className="mx-auto max-w-7xl flex-1"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-[100vw] h-[100vh] bg-background overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-none dark:bg-[url('/hero-bg.jpg')] before:absolute before:inset-0 before:bg-primary before:mix-blend-color before:opacity-0 dark:before:opacity-100" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        <ParticleNetwork />
      </div>

      <div ref={heroContentRef} className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
        <div className="flex flex-col items-start">
          <div className="hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-[11px] sm:text-xs font-mono mt-2 md:mt-0 mb-5 sm:mb-8" style={{ opacity: 0 }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            OPEN TO INTERNSHIP & FULL-TIME ROLES
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-display tracking-tighter leading-[0.9] mb-5 sm:mb-8">
            <span className="hero-heading-line inline-block" style={{ opacity: 0 }}>FULL</span>
            <br />
            <span className="hero-heading-line inline-block" style={{ opacity: 0 }}>STACK</span>
            <br />
            <span className="hero-heading-line inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary to-foreground" style={{ opacity: 0 }}>
              DEV_
            </span>
          </h1>
          <p className="hero-desc text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed mb-6 sm:mb-10" style={{ opacity: 0 }}>
            Final-year CSE student and SIH 2025 winner with internship
            experience building full-stack, AI, and collaborative apps with
            React, Next.js, Node.js, TypeScript, and PostgreSQL.
          </p>
          <div className="hero-cta flex flex-wrap gap-4 items-center" style={{ opacity: 0 }}>
            <button
              onClick={(e) => {
                e.preventDefault();
                if (typeof window !== 'undefined') {
                  const lenis = (window as any).lenis;
                  if (lenis && typeof lenis.scrollTo === 'function') {
                    lenis.scrollTo("#projects");
                  } else {
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
              className={cn("uppercase", buttonVariants({ size: "lg" }))}
            >
              View projects <ArrowRight className="size-4" />
            </button>
            <Link
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className={cn("uppercase", buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <FileText className="size-4" /> Resume
            </Link>
            <div className="flex gap-2">
              <Link
                href="https://github.com/shauryasingh0302"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" })
                )}
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://linkedin.com/in/shauryasingh0302"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" })
                )}
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="mailto:shauryasingh0302@icloud.com"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" })
                )}
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Abstract Element — terminal window */}
        <div className="hero-terminal relative mt-8 md:mt-0 w-full" style={{ opacity: 0 }}>
          {/* Ambient glow behind terminal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-xl bg-gradient-to-br from-white/10 via-transparent to-white/5 blur-2xl opacity-75"
          />

          <div
            ref={terminalContainerRef}
            className="relative flex flex-col min-h-[420px] max-h-[580px] md:h-[500px] md:max-h-none w-full rounded-lg border border-zinc-700/80 bg-zinc-950/95 text-zinc-100 backdrop-blur-md overflow-hidden shadow-[0_24px_64px_-16px_rgba(0,0,0,0.75),0_0_32px_-12px_rgba(255,255,255,0.12)]"
          >
            {/* Top accent gradient line */}
            <div className="h-[1px] w-full shrink-0 bg-gradient-to-r from-zinc-600 via-zinc-200 to-zinc-600" />

            {/* Titlebar */}
            <div className="flex items-center justify-between shrink-0 px-3.5 sm:px-4 py-2.5 sm:py-3 border-b border-zinc-800 bg-zinc-900/90">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-red-500/80"></span>
                <span className="size-2.5 rounded-full bg-amber-400/80"></span>
                <span className="size-2.5 rounded-full bg-emerald-500/80"></span>
              </div>
              <span className="font-mono text-[11px] text-zinc-400 tracking-wide">
                shaurya@dev:~
              </span>
              <span className="w-12"></span>
            </div>

            <div 
              ref={terminalBodyRef}
              data-lenis-prevent="true"
              className="p-4 sm:p-6 flex-1 min-h-0 overflow-y-auto overscroll-contain font-mono text-xs sm:text-[13px] leading-relaxed select-text break-words [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              <div className="term-line mb-3 sm:mb-4" style={{ animationDelay: "1.6s" }}>
                <span className="text-zinc-100 font-semibold">shaurya@dev</span>
                <span className="text-zinc-500">:~$</span>{" "}
                <span
                  className="term-type text-zinc-200"
                  style={{ "--chars": "6ch", animationDuration: "0.4s", animationDelay: "2.0s" } as React.CSSProperties}
                >
                  whoami
                </span>
              </div>
              <div
                className="term-line mb-3 sm:mb-4 pl-0 text-zinc-400"
                style={{ animationDelay: "2.4s" }}
              >
                Shaurya Singh —{" "}
                <span className="text-zinc-100 font-medium">Full-Stack Developer</span>
              </div>

              <div className="term-line mb-3 sm:mb-4" style={{ animationDelay: "2.9s" }}>
                <span className="text-zinc-100 font-semibold">shaurya@dev</span>
                <span className="text-zinc-500">:~$</span>{" "}
                <span
                  className="term-type text-zinc-200"
                  style={{ "--chars": "12ch", animationDuration: "0.6s", animationDelay: "2.9s" } as React.CSSProperties}
                >
                  cat now.json
                </span>
              </div>
              <div
                className="term-line mb-3 sm:mb-4 pl-3 sm:pl-4 text-zinc-500"
                style={{ animationDelay: "3.7s" }}
              >
                <div>{"{"}</div>
                <div>
                  {"  "}<span className="text-zinc-400">{"\u0022building\u0022"}</span>:{" "}
                  <span className="text-zinc-100">
                    {"\u0022AI-integrated full-stack apps\u0022"}
                  </span>
                  ,
                </div>
                <div>
                  {"  "}<span className="text-zinc-400">{"\u0022exploring\u0022"}</span>: [
                  <span className="text-zinc-100">
                    {"\u0022Vector DBs\u0022"}, {"\u0022Applied AI Applications\u0022"}
                  </span>
                  ]
                </div>
                <div>{"}"}</div>
              </div>

              <div className="term-line mb-3 sm:mb-4" style={{ animationDelay: "4.2s" }}>
                <span className="text-zinc-100 font-semibold">shaurya@dev</span>
                <span className="text-zinc-500">:~$</span>{" "}
                <span
                  className="term-type text-zinc-200"
                  style={{ "--chars": "12ch", animationDuration: "0.6s", animationDelay: "4.3s" } as React.CSSProperties}
                >
                  ls projects/
                </span>
              </div>
              <div
                className="term-line mb-3 sm:mb-4 pl-0 text-zinc-200 font-medium"
                style={{ animationDelay: "5.0s" }}
              >
                execos/&nbsp;&nbsp;kortex/&nbsp;&nbsp;slate/
              </div>

              <div
                className="term-line"
                style={{ animationDelay: "5.4s" }}
                onClick={() => terminalInputRef.current?.focus()}
              >
                {terminalHistory.map((entry, i) => (
                <div key={i} className="mb-4">
                  <div className="flex gap-2 text-zinc-300">
                    <span className="text-zinc-100 font-semibold">shaurya@dev:~$</span>
                    <span>{entry.command}</span>
                  </div>
                  {entry.response && (
                    <div className="mt-1 text-zinc-300 whitespace-pre-wrap pl-2 border-l-2 border-zinc-700 ml-1">
                      <TerminalResponse 
                        text={entry.response} 
                        onUpdate={scrollToBottom} 
                        onFinish={handleTypingFinish}
                      />
                    </div>
                  )}
                </div>
              ))}
              
              {(!isProcessing && !isTyping) && (
                <>
                  <div className="flex flex-wrap items-center gap-1.5 mt-3 mb-2">
                    <span className="text-[10px] text-zinc-500 mr-1">try:</span>
                    {["projects", "experience", "sih 2025", "skills"].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          submitTerminalCommand(chip);
                        }}
                        className="px-2 py-0.5 text-[11px] font-mono rounded border border-zinc-700 bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 hover:border-zinc-500 transition-colors cursor-pointer"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2 items-center text-zinc-400 mt-2">
                    <span className="text-zinc-100 font-semibold shrink-0">shaurya@dev:~$</span>
                  <div className="relative flex-1 min-h-[1em]">
                    <input
                      ref={terminalInputRef}
                      type="text"
                      value={terminalValue}
                      onChange={(e) => setTerminalValue(e.target.value)}
                      onKeyDown={handleTerminalKeyDown}
                      placeholder="try asking anything"
                      spellCheck="false"
                      autoComplete="off"
                      className="relative z-10 w-full bg-transparent border-none outline-none text-transparent caret-transparent font-mono text-xs sm:text-[13px] placeholder:text-zinc-600"
                    />
                    <span className="absolute inset-0 flex items-center whitespace-pre font-mono text-xs sm:text-[13px] text-zinc-100 pointer-events-none">
                      {terminalValue}
                      <span className="cursor-block text-zinc-100">▌</span>
                    </span>
                  </div>
                  </div>
                </>
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
    </div>
  );
}
