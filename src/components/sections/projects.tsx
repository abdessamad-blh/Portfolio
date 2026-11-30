import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { projectGroups, projects, projectsIntro } from "@/data/projects";
import type { Project } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ExternalLink } from "@/components/external-link";
import { GitHubIcon } from "@/components/icons";
import { Section } from "@/components/section";
import { AlsoBuilt } from "@/components/sections/also-built";
import { Architecture } from "@/components/sections/architecture";
import { cn } from "@/lib/utils";

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-4 pt-4 text-sm">
      <p className="rounded-lg bg-accent/70 px-3 py-2.5 font-medium text-foreground">
        <span className="sr-only">Result: </span>
        {project.result}
      </p>
      <div>
        <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">My role</h4>
        <p className="mt-1.5 text-foreground/90">{project.role}</p>
      </div>
      <div>
        <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Full stack</h4>
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const PREVIEW_CHIPS = 3;

function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { live, github } = project.links;
  const preview = project.stack.slice(0, PREVIEW_CHIPS);
  const more = project.stack.length - preview.length;
  return (
    <Card
      className={cn(
        "group/card flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg",
        wide && "md:grid md:grid-cols-2"
      )}
    >
      <div className={cn("relative overflow-hidden border-b bg-muted", wide && "md:row-span-3 md:border-r md:border-b-0")}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes={wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"}
          className={cn(
            "aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover/card:scale-[1.03]",
            wide && "md:h-full"
          )}
        />
        {live ? (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-emerald-800 shadow-sm backdrop-blur">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
            Live
          </span>
        ) : null}
      </div>

      <CardHeader className="gap-2 pb-3">
        <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground lg:min-h-[4.25rem]">{project.summary}</p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <ul className="flex flex-wrap content-start gap-1.5 lg:min-h-[3.25rem]" aria-label={`${project.title} main technologies`}>
          {preview.map((tech) => (
            <li key={tech}>
              <Badge variant="outline" className="bg-background font-normal">
                {tech}
              </Badge>
            </li>
          ))}
          {more > 0 ? (
            <li>
              <Badge variant="outline" className="bg-background font-normal text-muted-foreground">
                +{more}
              </Badge>
            </li>
          ) : null}
        </ul>

        <details className="group/details mt-auto pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between border-t pt-3 text-sm font-medium text-primary hover:text-primary/80 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="group-open/details:hidden">See details</span>
              <span className="hidden group-open/details:inline">Hide details</span>
              <span className="sr-only">: {project.title}</span>
            </span>
            <ChevronDown
              className="size-4 transition-transform group-open/details:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ProjectDetails project={project} />
        </details>
      </CardContent>

      {live || github ? (
        <CardFooter className="gap-4 border-t pt-4 text-sm font-medium">
          {live ? (
            <ExternalLink href={live} className="inline-flex items-center gap-1 text-foreground hover:text-primary">
              Live site<span className="sr-only">: {project.title}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ExternalLink>
          ) : null}
          {github ? (
            <ExternalLink href={github} className="inline-flex items-center gap-1.5 text-foreground hover:text-primary">
              <GitHubIcon className="size-4" />
              {project.links.githubLabel ?? "Code"}
              <span className="sr-only">: {project.title} on GitHub</span>
            </ExternalLink>
          ) : null}
        </CardFooter>
      ) : null}
    </Card>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Work"
      title="Featured projects"
      description={projectsIntro}
    >
      {/* Quick jump to each group. */}
      <nav aria-label="Project groups" className="-mt-4 mb-10">
        <ul className="flex flex-wrap gap-2">
          {projectGroups.map((group) => (
            <li key={group.id}>
              <a
                href={`#projects-${group.id}`}
                className="inline-flex items-center gap-2 rounded-full border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary"
              >
                {group.title}
                <span className="rounded-full bg-secondary px-1.5 text-xs text-muted-foreground">
                  {projects.filter((p) => p.category === group.id).length}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-16">
        {projectGroups.map((group) => {
          const items = projects.filter((p) => p.category === group.id);
          if (items.length === 0) return null;
          const wide = items.length === 1;
          return (
            <section key={group.id} id={`projects-${group.id}`} aria-labelledby={`projects-${group.id}-heading`}>
              <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3">
                <h3 id={`projects-${group.id}-heading`} className="text-xl font-semibold tracking-tight">
                  {group.title}
                </h3>
                <p className="text-sm text-muted-foreground">{group.description}</p>
              </header>
              <ul
                className={cn(
                  "grid items-start gap-6",
                  wide ? "grid-cols-1" : "sm:grid-cols-2",
                  items.length >= 3 && "lg:grid-cols-3"
                )}
              >
                {items.map((project) => (
                  <li key={project.slug}>
                    <ProjectCard project={project} wide={wide} />
                  </li>
                ))}
              </ul>
              {group.id === "web" ? (
                <>
                  <Architecture />
                  <AlsoBuilt />
                </>
              ) : null}
            </section>
          );
        })}
      </div>
    </Section>
  );
}
