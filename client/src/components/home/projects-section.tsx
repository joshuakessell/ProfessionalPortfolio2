import { useRef } from "react";
import {
  ExternalLink,
  Github,
  ArrowRight,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { featuredProjects } from "@/lib/data";
import { useGitHubRepos } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import type { Project } from "@/lib/types";

/* ─────────────── Tag Color Map ─────────────── */

function getTagClasses(tag: string): string {
  const colorMap: Record<string, string> = {
    React: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    TypeScript: "bg-blue-600/10 text-blue-700 dark:text-blue-300 border-blue-600/20",
    "Node.js": "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
    Express: "bg-green-600/10 text-green-700 dark:text-green-300 border-green-600/20",
    OpenAI: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    MongoDB: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
    Firebase: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    Java: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    Python: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    AI: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    "Machine Learning": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    "Computer Vision": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    "VS Code Extension": "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    "VS Code API": "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    "Test Data": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    "Unit Testing": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    "News Analysis": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    "Bias Detection": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    "Fact Checking": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    "Code Analysis": "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
    "Natural Language Processing": "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    "GitHub Integration": "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20",
    "Code Generation": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    "Repository Analysis": "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
  };

  return colorMap[tag] ?? "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20";
}

/* ─────────────── Project Card ─────────────── */

function ProjectCard({ project, index, isFeatured }: {
  project: Project;
  index: number;
  isFeatured: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isLaunchable = project.title === "Clarif-AI" || project.title === "GitIt?";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "group glass-card rounded-xl overflow-hidden h-full flex flex-col gradient-border",
        isFeatured && "md:col-span-2"
      )}
    >
      {/* Image */}
      <div className={cn(
        "relative overflow-hidden",
        isFeatured ? "h-56 md:h-64" : "h-48"
      )}>
        <img
          src={project.imageUrl}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
          <div className="flex gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target={isLaunchable ? "_blank" : undefined}
                rel={isLaunchable ? "noopener noreferrer" : undefined}
                download={!isLaunchable || undefined}
                className="bg-white/90 hover:bg-white text-gray-900 rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {isLaunchable ? (
                  <>
                    <ExternalLink className="h-3.5 w-3.5" /> Launch
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" /> Download
                  </>
                )}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/90 hover:bg-white text-gray-900 rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Github className="h-3.5 w-3.5" /> Code
              </a>
            )}
          </div>
        </div>
        {/* AI badge */}
        {project.aiProject && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-violet-500/90 text-white text-xs font-semibold border-0 shadow-lg shadow-violet-500/20">
              AI Project
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-semibold group-hover:text-gradient transition-all duration-200">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-xs text-muted-foreground italic mt-0.5">{project.subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-2">
            <TooltipProvider>
              {project.demoUrl && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={project.demoUrl}
                      target={isLaunchable ? "_blank" : undefined}
                      rel={isLaunchable ? "noopener noreferrer" : undefined}
                      download={!isLaunchable || undefined}
                      className="text-muted-foreground hover:text-foreground transition-colors p-1"
                      aria-label={isLaunchable ? `Launch ${project.title}` : `Download ${project.title}`}
                    >
                      {isLaunchable ? (
                        <ExternalLink className="h-4 w-4" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{isLaunchable ? "Launch App" : "Download Extension"}</p>
                  </TooltipContent>
                </Tooltip>
              )}
              {project.githubUrl && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors p-1"
                      aria-label={`View GitHub repository for ${project.title}`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>View Code</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </TooltipProvider>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag, i) => (
            <Badge
              key={i}
              variant="outline"
              className={cn(
                "text-[11px] font-medium border px-2 py-0.5",
                getTagClasses(tag)
              )}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────── Projects Section ─────────────── */

export default function ProjectsSection() {
  const { isLoading, error } = useGitHubRepos();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <div className="w-full" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work, side projects, and open-source contributions.
          </p>
        </motion.div>

        {/* GitHub button */}
        <motion.div
          className="mb-10 flex justify-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }}
        >
          <Button
            variant="outline"
            className="bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white shadow-md hover:shadow-lg transition-all"
            asChild
          >
            <a
              href="https://github.com/joshuakessell"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
              aria-label="View Joshua Kessell's GitHub profile"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View GitHub Profile
            </a>
          </Button>
        </motion.div>

        {/* Project grid — bento style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {isLoading ? (
            // Skeleton loading
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="glass-card rounded-xl overflow-hidden animate-pulse">
                <div className="h-48 bg-accent/50" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-2/3 bg-accent/50 rounded" />
                  <div className="h-4 w-full bg-accent/50 rounded" />
                  <div className="h-4 w-5/6 bg-accent/50 rounded" />
                  <div className="flex gap-2">
                    <div className="h-5 w-14 bg-accent/50 rounded" />
                    <div className="h-5 w-18 bg-accent/50 rounded" />
                  </div>
                </div>
              </div>
            ))
          ) : error ? (
            <div className="col-span-full p-8 glass-card rounded-xl text-center">
              <p className="text-muted-foreground">
                Unable to load GitHub projects. Please try again later.
              </p>
            </div>
          ) : (
            featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isFeatured={index === 0}
              />
            ))
          )}
        </div>

        {/* View all link */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <Button variant="link" className="text-muted-foreground hover:text-foreground" asChild>
            <a
              href="https://github.com/joshuakessell?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
