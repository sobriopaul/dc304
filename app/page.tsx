import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Hello, my name is Kris Paul Sobrio
      </h1>

      <p className="mt-2">
        I am a college student learning Next.js and web development.
        I want to improve my programming skills and build useful websites.
      </p>

      <Link
        href="/projects"
        className="mt-4 inline-block underline"
      >
        See my projects
      </Link>
    </main>
  );
}
