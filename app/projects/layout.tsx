export default function ProjectsLayout({ children }: LayoutProps<"/projects">) {
  return (
    <>
      <header className="border-b bg-gray-50 px-8 py-3 text-sm font-semibold text-gray-700">
        Kris Paul Sobrio&apos; Project Showcase
      </header>
      {children}
    </>
  );
}
