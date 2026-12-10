"use client";

import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePreloader } from "@/components/preloader";

const AboutSection = () => {
  const { isLoading } = usePreloader();

  // Wrapper that only applies motion after preloader is done (like ExperienceSection)
  const MotionDiv = ({ animate, delay, children, className }: { animate: boolean; delay: number; children: React.ReactNode; className?: string }) =>
    animate ? (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay }}
        className={className}
      >
        {children}
      </motion.div>
    ) : (
      <div className={className}>{children}</div>
    );

  return (
    <SectionWrapper
      id="about"
      className="flex flex-col items-center justify-center min-h-[100vh] py-20"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="about"
          title="About Me"
          desc="A little more about who I am and what drives me."
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="space-y-8">
          <MotionDiv animate={!isLoading} delay={0.1}>
            <Card className={cn(
              "bg-card text-card-foreground border-border",
              "hover:border-primary/20 transition-colors duration-300",
              "shadow-sm hover:shadow-md"
            )}>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl font-bold tracking-tight">About Me</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed">
                  <p className="font-mono text-base text-muted-foreground mb-6">
                    I am an aspiring AI Engineer and Software Developer passionate about building intelligent systems that solve real-world problems.
                  </p>
                  <p className="font-mono text-base text-muted-foreground mb-6">
                    My interests include artificial intelligence, machine learning, deep learning, computer vision, generative AI, and full-stack development.
                  </p>
                  <p className="font-mono text-base text-muted-foreground mb-6">
                    I enjoy transforming ideas into working prototypes, experimenting with emerging technologies, and participating in hackathons and technical projects.
                  </p>
                  <p className="font-mono text-base text-muted-foreground">
                    My goal is to build impactful technology through continuous learning, creativity, and engineering.
                  </p>
                </div>
              </CardContent>
            </Card>
          </MotionDiv>

          {/* Quick facts */}
          <MotionDiv animate={!isLoading} delay={0.3} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className={cn(
              "bg-card text-card-foreground border-border",
              "hover:border-primary/20 transition-colors duration-300",
              "shadow-sm hover:shadow-md",
              "p-6"
            )}>
              <div className="text-center">
                <div className="text-3xl font-bold font-display text-foreground">6+</div>
                <div className="text-sm text-muted-foreground mt-1">Hackathons</div>
              </div>
            </Card>
            <Card className={cn(
              "bg-card text-card-foreground border-border",
              "hover:border-primary/20 transition-colors duration-300",
              "shadow-sm hover:shadow-md",
              "p-6"
            )}>
              <div className="text-center">
                <div className="text-3xl font-bold font-display text-foreground">12+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects Built</div>
              </div>
            </Card>
            <Card className={cn(
              "bg-card text-card-foreground border-border",
              "hover:border-primary/20 transition-colors duration-300",
              "shadow-sm hover:shadow-md",
              "p-6"
            )}>
              <div className="text-center">
                <div className="text-3xl font-bold font-display text-foreground">2</div>
                <div className="text-sm text-muted-foreground mt-1">Prizes Won</div>
              </div>
            </Card>
            <Card className={cn(
              "bg-card text-card-foreground border-border",
              "hover:border-primary/20 transition-colors duration-300",
              "shadow-sm hover:shadow-md",
              "p-6"
            )}>
              <div className="text-center">
                <div className="text-3xl font-bold font-display text-foreground">30+</div>
                <div className="text-sm text-muted-foreground mt-1">Technologies</div>
              </div>
            </Card>
          </MotionDiv>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;