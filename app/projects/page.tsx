import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <p className="mt-2">A few projects I have worked on or planned:</p>
      <ul className="mt-4 list-disc space-y-2 pl-6">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link className="underline" href={`/projects/${project.slug}`}>
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
