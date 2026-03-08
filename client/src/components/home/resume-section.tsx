import { useRef } from "react";
import {
  Download,
  Code,
  Server,
  Box,
  GitBranch,
  Database,
  BrainCircuit,
  CheckCircle2,
  GraduationCap,
  Cloud,
  Boxes,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { resumeTabs, experiences, skills, tools, education } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import type { Experience as ExperienceType, SubRole, Education as EducationType } from "@/lib/types";

/* ─────────────── Icon Resolver ─────────────── */
const iconMap: Record<string, typeof Code> = {
  Code, Server, Box, GitBranch, Database, BrainCircuit, Cloud, Boxes, Terminal,
};

function resolveIcon(name: string) {
  return iconMap[name] ?? Code;
}

/* ─────────────── Reveal Wrapper ─────────────── */
function Reveal({ children, delay = 0, className }: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────── Experience Card ─────────────── */
function ExperienceCard({ exp, index }: { exp: ExperienceType; index: number }) {
  return (
    <Reveal delay={index * 0.1} className="relative timeline-item">
      <div className="timeline-dot" />
      <div className="glass-card rounded-xl p-6">
        {/* Header */}
        <div className={cn("flex flex-col md:flex-row md:justify-between", exp.subRoles ? "mb-5" : "mb-4")}>
          <div className="flex-1">
            <h3 className="text-xl font-semibold">{exp.title}</h3>
            {exp.company !== exp.title && (
              <div className="text-sm font-medium text-gradient mt-0.5">{exp.company}</div>
            )}
          </div>
          <div className="text-left md:text-right mt-2 md:mt-0">
            <div className="text-sm text-muted-foreground font-medium">{exp.period}</div>
            {exp.current && (
              <Badge className="mt-1 bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                Current
              </Badge>
            )}
          </div>
        </div>

        {/* Responsibilities */}
        {exp.responsibilities.length > 0 && (
          <ul className="grid md:grid-cols-2 gap-2.5">
            {exp.responsibilities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Sub-roles */}
        {exp.subRoles && exp.subRoles.length > 0 && (
          <div className="space-y-4 mt-1">
            {exp.subRoles.map((subRole) => (
              <SubRoleCard key={subRole.id} subRole={subRole} />
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

/* ─────────────── SubRole Card ─────────────── */
function SubRoleCard({ subRole }: { subRole: SubRole }) {
  return (
    <div className="glass-panel rounded-lg p-5 bg-accent/30">
      <div className="flex flex-col md:flex-row md:justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-lg font-semibold">{subRole.title}</h4>
          {subRole.client && (
            <div className="text-sm font-medium text-gradient">{subRole.client}</div>
          )}
        </div>
        <div className="text-sm text-muted-foreground font-medium mt-1 md:mt-0">
          {subRole.period}
        </div>
      </div>
      <ul className="grid md:grid-cols-2 gap-2.5">
        {subRole.responsibilities.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────── Skills Grid ─────────────── */
function SkillsGrid() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Technical Skills */}
      <Reveal>
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-5">Technical Skills</h3>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  "bg-blue-500/8 text-blue-700 dark:text-blue-300",
                  "border border-blue-500/15 dark:border-blue-400/15",
                  "hover:bg-blue-500/15 hover:scale-[1.03] cursor-default"
                )}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Tools & Platforms */}
      <Reveal delay={0.15}>
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-5">Tools & Platforms</h3>
          <div className="grid grid-cols-2 gap-3">
            {tools.map((tool, index) => {
              const Icon = resolveIcon(tool.icon);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.06 }}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg transition-all duration-200",
                    "bg-accent/40 hover:bg-accent/70",
                    "border border-border/30",
                    "hover:scale-[1.02] cursor-default"
                  )}
                >
                  <Icon className="h-5 w-5 text-violet-500 dark:text-violet-400 shrink-0" />
                  <span className="text-sm font-medium">{tool.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ─────────────── Education Card ─────────────── */
function EducationCard({ edu, index }: { edu: EducationType; index: number }) {
  return (
    <Reveal delay={index * 0.12} className="relative timeline-item">
      <div className="timeline-dot" />
      <div className="glass-card rounded-xl p-6 flex flex-col md:flex-row gap-5">
        <div className="md:w-1/5 flex flex-col items-start gap-2">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500/15 to-violet-500/15 rounded-xl flex items-center justify-center">
            <GraduationCap className="h-7 w-7 text-blue-500" />
          </div>
          <div className="text-sm text-muted-foreground font-medium">{edu.period}</div>
          {edu.current && (
            <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
              Current
            </Badge>
          )}
        </div>
        <div className="md:w-4/5">
          <h3 className="text-xl font-semibold mb-1">{edu.degree}</h3>
          <div className="text-sm font-medium text-gradient mb-2">{edu.institution}</div>
          <p className="text-sm text-muted-foreground leading-relaxed">{edu.description}</p>
        </div>
      </div>
    </Reveal>
  );
}

/* ─────────────── Main Resume Section ─────────────── */
export function ResumeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div className="w-full" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Professional Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey as a developer, showcasing experience, skills, and education.
          </p>
        </motion.div>

        {/* Download resume */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          <a href="/joshua-kessell-resume-june-2025.pdf" download target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </Button>
          </a>
          <span className="text-xs text-muted-foreground">Updated June 2025</span>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="experience" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-accent/50 dark:bg-accent/30 p-1 rounded-xl h-auto">
              {resumeTabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    "px-5 py-2.5 text-sm font-medium rounded-lg",
                    "data-[state=active]:bg-background dark:data-[state=active]:bg-background",
                    "data-[state=active]:text-foreground",
                    "data-[state=active]:shadow-sm",
                    "transition-all duration-200"
                  )}
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Experience Tab */}
          <TabsContent value="experience" className="mt-0">
            <div className="timeline space-y-6">
              {experiences.map((exp, index) => (
                <ExperienceCard key={exp.id} exp={exp} index={index} />
              ))}
            </div>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="mt-0">
            <SkillsGrid />
          </TabsContent>

          {/* Education Tab */}
          <TabsContent value="education" className="mt-0">
            <div className="timeline space-y-6">
              {education.map((edu, index) => (
                <EducationCard key={edu.id} edu={edu} index={index} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default ResumeSection;
