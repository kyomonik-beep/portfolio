import Link from "next/link";
import { projects } from "@/lib/data";
import SectionTag from "@/components/ui/SectionTag";

export const metadata = {
  title: "Projects | Kyomonik",
  description: "Explore all projects by Kyomonik - AI Engineer & Fullstack Developer based in Singapore.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-bg py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionTag>Portfolio</SectionTag>
          <h1 className="font-kalam text-4xl md:text-5xl text-fg mt-4">
            All <span className="wavy-underline">Projects</span>
          </h1>
          <p className="font-patrick text-fg/70 mt-4 max-w-2xl mx-auto">
            A collection of projects I&apos;ve built, from AI-powered applications to fullstack web platforms.
            Click on any project to learn more about it.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group"
            >
              <article
                className="
                  bg-white border-2 border-border p-6 h-full
                  transition-all duration-200
                  hover:shadow-hard hover:-translate-x-1 hover:-translate-y-1
                  active:shadow-none active:translate-x-0 active:translate-y-0
                "
                style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
              >
                {/* Thumbnail */}
                <div
                  className={`
                    -mx-6 -mt-6 mb-4 h-40
                    bg-gradient-to-br ${project.gradient}
                    flex items-center justify-center
                    border-b-2 border-border
                    group-hover:scale-[1.02] transition-transform
                  `}
                >
                  <span className="text-5xl">{project.emoji}</span>
                </div>

                {/* Content */}
                <h2 className="font-kalam text-xl text-fg mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h2>
                <p className="font-patrick text-fg/80 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 4).map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue/10 text-blue font-patrick text-xs border border-blue/30"
                      style={{ borderRadius: "4px" }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span
                      className="px-2 py-1 bg-muted text-fg/70 font-patrick text-xs border border-border"
                      style={{ borderRadius: "4px" }}
                    >
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* View Details */}
                <span className="font-patrick text-sm text-accent flex items-center gap-1">
                  View Details →
                </span>
              </article>
            </Link>
          ))}
        </div>

        {/* Back to Home */}
        <div className="text-center mt-16">
          <Link
            href="/"
            className="
              inline-block font-patrick text-fg
              bg-white border-2 border-border px-6 py-3
              transition-all duration-200
              hover:shadow-hard hover:-translate-x-1 hover:-translate-y-1
              active:shadow-none active:translate-x-0 active:translate-y-0
            "
            style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
