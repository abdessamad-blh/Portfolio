import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { projectGroups, projects } from "@/data/projects";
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
    <div className="flex flex-col gap-3">
      <div>
        <h4 className="font-medium">My role</h4>
        <p className="mt-1 text-muted-foreground">{project.role}</p>
      </div>
      <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
        {project.stack.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { live, github } = project.links;
  return (
    <Card
      className={cn(
        "flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md",
        wide && "md:grid md:grid-cols-2"
      )}
    >
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        sizes={wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"}
        className={cn(
          "aspect-[16/10] w-full border-b bg-muted object-cover",
          wide && "md:row-span-3 md:h-full md:border-r md:border-b-0"
        )}
      />
      <CardHeader className="gap-1.5 pb-4">
        <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="text-sm text-muted-foreground">{project.summary}</p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 text-sm">
        <p className="rounded-lg bg-accent/70 px-3 py-2.5 font-medium text-foreground">
          <span className="sr-only">Result: </span>
          {project.result}
        </p>

        {/* Phones: role and stack tucked behind a native toggle to keep cards short. */}
        <details className="group mt-auto sm:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-md py-1 font-medium text-foreground [&::-webkit-details-marker]:hidden">
            Details: role & stack
            <ChevronDown
              className="size-4 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="pt-3">
            <ProjectDetails project={project} />
          </div>
        </details>

        {/* Larger screens: always visible. */}
        <div className="mt-auto hidden sm:block">
          <ProjectDetails project={project} />
        </div>
      </CardContent>
      {live || github ? (
        <CardFooter className="gap-4 border-t pt-4 text-sm font-medium">
          {live ? (
            <ExternalLink
              href={live}
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              Live site<span className="sr-only">: {project.title}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ExternalLink>
          ) : null}
          {github ? (
            <ExternalLink
              href={github}
              className="inline-flex items-center gap-1.5 text-foreground hover:text-primary"
            >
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
      description="Selected work across web apps, AI and data."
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
                  "grid gap-6",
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
