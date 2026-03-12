import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Kyomonik`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-bg py-20 px-4 md:px-6">
      <article className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            href="/projects"
            className="font-patrick text-fg/70 hover:text-accent transition-colors"
          >
            ← All Projects
          </Link>
        </nav>

        {/* Header */}
        <header className="mb-12">
          {/* Thumbnail */}
          <div
            className={`
              w-full h-64 md:h-80 mb-8
              bg-gradient-to-br ${project.gradient}
              flex items-center justify-center
              border-2 border-border
            `}
            style={{ borderRadius: "30px 5px 20px 5px / 5px 20px 5px 30px" }}
          >
            <span className="text-8xl">{project.emoji}</span>
          </div>

          <h1 className="font-kalam text-4xl md:text-5xl text-fg mb-4">
            {project.title}
          </h1>
          <p className="font-patrick text-xl text-fg/80 mb-6">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="
                  px-3 py-1.5 bg-blue/10 text-blue
                  font-patrick text-sm border-2 border-blue/30
                "
                style={{ borderRadius: "4px" }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                font-patrick text-fg bg-fg text-bg
                border-2 border-border px-5 py-2.5
                transition-all duration-200
                hover:shadow-hard hover:-translate-x-1 hover:-translate-y-1
                active:shadow-none active:translate-x-0 active:translate-y-0
              "
              style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
            >
              💻 View on GitHub
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  font-patrick text-fg bg-white
                  border-2 border-border px-5 py-2.5
                  transition-all duration-200
                  hover:shadow-hard hover:-translate-x-1 hover:-translate-y-1
                  active:shadow-none active:translate-x-0 active:translate-y-0
                "
                style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
              >
                🔗 Live Demo
              </a>
            )}
          </div>
        </header>

        {/* Long Description */}
        <section className="mb-12">
          <h2 className="font-kalam text-2xl text-fg mb-4">
            About This Project
          </h2>
          <div className="font-patrick text-lg text-fg/80 leading-relaxed bg-white border-2 border-border p-6"
            style={{ borderRadius: "30px 5px 20px 5px / 5px 20px 5px 30px" }}
          >
            <p>{project.longDescription}</p>
          </div>
        </section>

        {/* Features */}
        {project.features.length > 0 && (
          <section className="mb-12">
            <h2 className="font-kalam text-2xl text-fg mb-4">
              Key Features
            </h2>
            <ul className="space-y-3">
              {project.features.map((feature, index) => (
                <li
                  key={index}
                  className="
                    flex items-start gap-3
                    font-patrick text-fg/80 text-lg
                    bg-white border-2 border-border p-4
                  "
                  style={{ borderRadius: "15px 5px 15px 5px / 5px 15px 5px 15px" }}
                >
                  <span className="text-accent mt-0.5">✦</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Back Navigation */}
        <footer className="flex flex-wrap gap-4 pt-8 border-t-2 border-border">
          <Link
            href="/projects"
            className="
              inline-flex items-center gap-2
              font-patrick text-fg bg-white
              border-2 border-border px-5 py-2.5
              transition-all duration-200
              hover:shadow-hard hover:-translate-x-1 hover:-translate-y-1
              active:shadow-none active:translate-x-0 active:translate-y-0
            "
            style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
          >
            ← All Projects
          </Link>
          <Link
            href="/"
            className="
              inline-flex items-center gap-2
              font-patrick text-fg bg-muted
              border-2 border-border px-5 py-2.5
              transition-all duration-200
              hover:shadow-hard hover:-translate-x-1 hover:-translate-y-1
              active:shadow-none active:translate-x-0 active:translate-y-0
            "
            style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
          >
            🏠 Back to Home
          </Link>
        </footer>
      </article>
    </main>
  );
}
