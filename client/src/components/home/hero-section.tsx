import { Button } from "@/components/ui/button";
import { ChevronDown, Sparkles } from "lucide-react";
import { smoothScrollToElement } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const techStack = [
  { name: "React", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20" },
  { name: "Node.js", color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" },
  { name: "TypeScript", color: "bg-blue-600/10 text-blue-700 dark:text-blue-300 border-blue-600/20" },
  { name: "Java", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20" },
  { name: "AI Integration", color: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};

export default function HeroSection() {
  return (
    <div className="w-full relative min-h-[80vh] flex items-center">
      {/* Gradient mesh background */}
      <div className="gradient-mesh" aria-hidden="true" />

      <div className="w-full max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20 relative z-10">
        {/* Left — Text content */}
        <motion.div
          className="w-full md:w-3/5 space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
            <span className="text-sm font-medium text-muted-foreground">
              Full Stack Developer
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
          >
            Building{" "}
            <span className="text-gradient">exceptional</span>
            <br />
            web experiences
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            I design and develop modern web applications with a focus on performance,
            accessibility, and user experience — leveraging the latest technologies including AI.
          </motion.p>

          {/* Tech stack pills */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 pt-2">
            {techStack.map((tech) => (
              <span
                key={tech.name}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                  "hover:scale-105 hover:shadow-sm cursor-default",
                  tech.color
                )}
              >
                {tech.name}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
              onClick={() => smoothScrollToElement("projects")}
            >
              View My Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border/60 hover:bg-accent transition-colors"
              onClick={() => smoothScrollToElement("resume")}
            >
              Check My Resume
            </Button>
          </motion.div>
        </motion.div>

        {/* Right — Profile image */}
        <motion.div
          className="w-full md:w-2/5 flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="relative">
            {/* Gradient ring around image */}
            <div className="gradient-ring w-64 sm:w-72 lg:w-80 animate-glow-pulse">
              <div className="overflow-hidden bg-background">
                <img
                  src="/profile.jpg"
                  alt="Joshua Kessell - Professional headshot"
                  className="w-full h-auto"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            {/* Availability badge */}
            <motion.div
              className="absolute -bottom-3 -right-3 glass-card rounded-xl px-4 py-2.5 shadow-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              role="status"
              aria-live="polite"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className="text-xs font-semibold whitespace-nowrap">Available for projects</span>
              </div>
            </motion.div>

            {/* Sparkles badge */}
            <motion.div
              className="absolute -top-3 -left-3 glass-card rounded-xl px-3 py-2 shadow-lg"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-violet-500" />
                <span className="text-xs font-semibold">AI Builder</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Button
          onClick={() => smoothScrollToElement("resume")}
          variant="ghost"
          size="icon"
          className="rounded-full opacity-50 hover:opacity-100 animate-float"
          aria-label="Scroll to Resume section"
        >
          <ChevronDown className="h-5 w-5" />
        </Button>
      </motion.div>
    </div>
  );
}
