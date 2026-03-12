"use client";

import Card from "../ui/Card";
import SectionTag from "../ui/SectionTag";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <SectionTag>Education</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg mt-4">
            Academic <span className="wavy-underline">Background</span>
          </h2>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <Card
              key={edu.id}
              variant={edu.featured ? "yellow" : "default"}
              rotation={edu.featured ? -1 : 0}
              decoration={edu.featured ? "tack" : "none"}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`
                    w-14 h-14 flex-shrink-0
                    flex items-center justify-center
                    border-2 border-border
                    ${edu.featured ? "bg-white" : "bg-yellow"}
                  `}
                  style={{ borderRadius: "10px 2px 8px 2px / 2px 8px 2px 10px" }}
                >
                  <span className="text-2xl">{edu.icon}</span>
                </div>
                <div className="flex-grow">
                  <h3 className="font-kalam text-xl text-fg">
                    {edu.institution}
                  </h3>
                  <p className="font-patrick text-accent">{edu.degree}</p>
                  <span
                    className="inline-block mt-2 px-3 py-1 bg-muted font-patrick text-sm border-2 border-border"
                    style={{ borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px" }}
                  >
                    {edu.period}
                  </span>
                  <p className="font-patrick text-fg/80 mt-3">
                    {edu.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
