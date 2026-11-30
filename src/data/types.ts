// Shared content types. Edit content in the sibling files, not here.

export type Profile = {
  name: string;
  /** Short role line shown under the name. */
  title: string;
  location: string;
  /** 1–2 sentence intro under the title. */
  intro: string;
  /** Status badge next to the photo, e.g. "Open to work". Empty string hides it. */
  availability: string;
  /** A few key technologies shown under the hero buttons. */
  coreStack: string[];
  /** Path in /public. Recommended: square, ~600×600, < 100 KB. */
  photo: string;
  photoAlt: string;
  email: string;
  linkedin: string;
  github: string;
  /** Optional: when unset, the CV buttons are hidden. Paths in /public. */
  cvEn?: string;
  cvFr?: string;
};

/** A single number + label shown in the proof strip under the hero. */
export type Highlight = {
  value: string;
  label: string;
};

export type Seo = {
  /** Browser tab / search result title. */
  title: string;
  description: string;
  keywords: string[];
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectCategory = "web" | "ai" | "data" | "infra";

export type ProjectGroup = {
  id: ProjectCategory;
  title: string;
  description: string;
};

export type Project = {
  /** Unique, URL-safe id. */
  slug: string;
  /** Which group the project is shown in. */
  category: ProjectCategory;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  /** Outcome or metric. Only real, verifiable numbers. */
  result: string;
  image: ProjectImage;
  links: {
    live?: string;
    /** Only set when the repository is public. */
    github?: string;
    /** Link text for the GitHub link. Defaults to "Code". */
    githubLabel?: string;
  };
};

export type AlsoBuiltItem = {
  title: string;
  description: string;
  /** Live site or main link. */
  href?: string;
  /** Public repository, if any. */
  github?: string;
  badge?: string;
};

export type SkillGroup = {
  name: string;
  skills: string[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  /** Free text, e.g. "2024 — present". */
  period: string;
  location?: string;
  /** 0–3 short bullet points. */
  highlights: string[];
};
