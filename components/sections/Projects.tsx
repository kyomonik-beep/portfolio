"use client";

import Link from "next/link";
import Button from "../ui/Button";
import SectionTag from "../ui/SectionTag";
import { getFeaturedProjects } from "@/lib/data";

export default function Projects() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section id="projects" className="py-16 md:py-20 px-4 md:px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <SectionTag>Portfolio</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg mt-4">
            Featured <span className="wavy-underline">Projects</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group"
            >
              <article
                className="
                  bg-white border-2 border-border p-6 h-full
                  flex flex-col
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
                <h3 className="font-kalam text-xl text-fg mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="font-patrick text-fg/80 mb-4 flex-grow">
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

        {/* View All Button */}
        <div className="text-center">
          <Button href="/projects" variant="secondary">
            View All Projects →
          </Button>
        </div>
      </div>
    </section>
  );
}
