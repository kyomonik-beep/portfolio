"use client";

import Card from "../ui/Card";
import SectionTag from "../ui/SectionTag";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <SectionTag>Experience</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg mt-4">
            My <span className="wavy-underline">Journey</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="relative pl-8 md:pl-12 pb-12 last:pb-0">
              {/* Timeline Line */}
              {index < experiences.length - 1 && (
                <div className="timeline-connector" />
              )}

              {/* Timeline Dot */}
              <div
                className={`
                  absolute left-0 top-2 w-4 h-4 rounded-full border-2 border-border
                  ${
                    exp.variant === "current"
                      ? "bg-accent"
                      : exp.variant === "recent"
                      ? "bg-blue"
                      : "bg-muted"
                  }
                `}
              />

              {/* Experience Card */}
              <Card variant="default" rotation={0}>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="font-kalam text-xl md:text-2xl text-fg">
                      {exp.title}
                    </h3>
                    <p className="font-patrick text-lg text-accent">
                      {exp.company}
                    </p>
                    <p className="font-patrick text-muted">{exp.location}</p>
                  </div>
                  <span
                    className={`
                      px-3 py-1 font-patrick text-sm border-2 border-border
                      ${
                        exp.current
                          ? "bg-accent text-white"
                          : "bg-muted text-fg"
                      }
                    `}
                    style={{ borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px" }}
                  >
                    {exp.period}
                  </span>
                </div>

                <p className="font-patrick text-fg/80 mb-4">{exp.description}</p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-muted/50 font-patrick text-sm border border-border"
                      style={{ borderRadius: "4px" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
