"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="p-8" role="alert">
      <h2 className="text-xl font-bold">Could not load this project</h2>
      <p className="mt-2">{error.message}</p>
      <button
        className="mt-4 rounded border px-4 py-2 underline"
        onClick={() => retry()}
      >
        Try again
      </button>
    </main>
  );
}
