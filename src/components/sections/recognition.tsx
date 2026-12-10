"use client";

import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Award, Trophy, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { usePreloader } from "@/components/preloader";

const achievements = [
  {
    title: "3rd Prize",
    project: "M-TRAFFIC COP",
    event: "Tamil Nadu Police Hackathon",
    date: "January 2026",
    icon: Trophy,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    title: "2nd Prize",
    project: "WELFY CONNECT",
    event: "Bharath University Hackathon",
    date: "October 2025",
    icon: Award,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Selected for Startup-Level Development Discussions",
    project: "URBANSEVA",
    event: "",
    date: "",
    icon: Star,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
];

const RecognitionSection = () => {
  const { isLoading } = usePreloader();

  // Wrapper that only applies motion after preloader is done (like ExperienceSection)
  const MotionDiv = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
    animate ? (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay }}
      >
        {children}
      </motion.div>
    ) : (
      <div>{children}</div>
    );

  return (
    <SectionWrapper
      id="recognition"
      className="flex flex-col items-center justify-center min-h-[80vh] py-20"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="recognition"
          title="Achievements & Recognition"
          desc="Awards and recognition from hackathons and competitions."
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="space-y-6">
          {achievements.map((achievement, index) => (
            <MotionDiv key={index} animate={!isLoading} delay={index * 0.1}>
              <Card className={cn(
                "bg-card text-card-foreground border-border",
                "hover:border-primary/20 transition-colors duration-300",
                "shadow-sm hover:shadow-md"
              )}>
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "shrink-0 w-14 h-14 rounded-xl flex items-center justify-center",
                      achievement.bgColor
                    )}>
                      <achievement.icon className={cn("w-7 h-7", achievement.color)} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {achievement.title}
                      </h3>
                      <p className="font-mono text-base text-foreground/80 mt-1">
                        {achievement.project}
                      </p>
                      {achievement.event && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {achievement.event}
                          {achievement.date && ` — ${achievement.date}`}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </MotionDiv>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default RecognitionSection;