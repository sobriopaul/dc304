export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "student-portfolio",
    name: "Student Portfolio",
    description:
      "A personal website introducing me, sharing my work, and tracking my growth as a web developer.",
  },
  {
    slug: "study-planner",
    name: "Study Planner",
    description:
      "A simple planner concept for organizing class assignments, study sessions, and upcoming deadlines.",
  },
  {
    slug: "campus-guide",
    name: "Campus Guide",
    description:
      "A student friendly guide concept for finding useful places and services around campus.",
  },
];
