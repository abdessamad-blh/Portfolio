import { ArrowDown } from "lucide-react";

import { electroskyArchitecture as arch } from "@/data/architecture";
import { ExternalLink } from "@/components/external-link";
import { GitHubIcon } from "@/components/icons";

/** Layered architecture diagram (pure HTML/CSS: readable, responsive, no images). */
export function Architecture() {
  return (
    <figure className="mt-10 rounded-2xl border bg-muted p-5 sm:p-8" aria-labelledby="architecture-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 id="architecture-heading" className="text-base font-semibold tracking-tight">
          {arch.title}
        </h4>
        <ExternalLink
          href={arch.repo}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <GitHubIcon className="size-4" />
          Infra repo
        </ExternalLink>
      </div>

      <ol className="mt-6 flex flex-col items-stretch">
        {arch.layers.map((layer, i) => (
          <li key={layer.label} className="flex flex-col items-center">
            <div className="grid w-full gap-2 sm:grid-cols-[8rem_1fr] sm:items-center sm:gap-4">
              <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {layer.label}
              </span>
              <ul
                className={[
                  "grid gap-2",
                  layer.nodes.length === 1 ? "grid-cols-1 sm:max-w-xs sm:justify-self-center sm:w-full" : "",
                  layer.nodes.length === 2 ? "grid-cols-2" : "",
                  layer.nodes.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "",
                  layer.nodes.length >= 4 ? "grid-cols-2 lg:grid-cols-4" : "",
                ].join(" ")}
              >
                {layer.nodes.map((node) => (
                  <li
                    key={node.name}
                    className={[
                      "rounded-xl border bg-background px-3 py-2.5 text-center shadow-xs",
                      layer.label === "Services" ? "border-primary/30 ring-1 ring-primary/10" : "",
                    ].join(" ")}
                  >
                    <span className="block text-sm font-semibold">{node.name}</span>
                    <span className="block text-xs text-muted-foreground">{node.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            {i < arch.layers.length - 1 ? (
              <ArrowDown aria-hidden="true" className="my-2 size-4 text-primary/60 sm:ml-32" />
            ) : null}
          </li>
        ))}
      </ol>

      <figcaption className="mt-6 text-sm text-muted-foreground">{arch.caption}</figcaption>
    </figure>
  );
}
