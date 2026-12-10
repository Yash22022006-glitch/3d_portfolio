"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, FileText, Github, Linkedin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import { Typewriter } from "@/components/ui/typewriter";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  const firstName = config.author.split(" ")[0];
  const lastName = config.author.split(" ").slice(1).join(" ");

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  Hi, I am
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "-ml-[6px] leading-none text-transparent text-slate-800 text-left",
                        "font-bold text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                        "cursor-default text-edge-outline font-display "
                      )}
                    >
                      <Typewriter text={firstName} speed={80} className="text-edge-outline" />
                      <br className="md:block hiidden" />
                      <Typewriter text={lastName} speed={80} className="text-edge-outline" />
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    theres something waiting for you in devtools
                  </TooltipContent>
                </Tooltip>
              </Blur>
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  <Typewriter text={config.tagline} speed={50} />
                </p>
              </Blur>
              <Blur animate={!isLoading} delay={1.5}>
                <p
                  className={cn(
                    "md:self-start md:mt-6 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-lg md:text-lg max-w-xl leading-relaxed"
                  )}
                >
                  Building intelligent systems and practical software solutions through AI, machine learning, and creative engineering.
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link
                href="#projects"
                className="flex-1"
              >
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full" size="lg">
                    View My Work
                    <Github className="ml-3 w-5 h-5" />
                  </Button>
                </Box>
              </Link>
              <Link
                href="#contact"
                className="flex-1"
              >
                <Box animate={!isLoading} delay={2.2}>
                  <Button variant={"outline"} className="flex items-center gap-2 w-full" size="lg">
                    Get In Touch
                    <File className="ml-3 w-5 h-5" />
                  </Button>
                </Box>
              </Link>
              <div className="md:self-start flex gap-3 mt-4">
                <div className="flex items-center h-full gap-2">
                  <Link
                    href={config.social.github}
                    target="_blank"
                  >
                    <Button variant={"outline"}>
                      <SiGithub size={24} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiLinkedin size={24} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.twitter}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiX size={24} />
                    </Button>
                  </Link>
                  <Link
                    href="/Yashvanth_S_R_Resume.pdf"
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <FileText size={24} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;