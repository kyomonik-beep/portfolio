"use client";

import Card from "../ui/Card";
import SectionTag from "../ui/SectionTag";
import { skillCategories, languages } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-20 px-4 md:px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <SectionTag className="mb-4">Skills & Technologies</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg">
            My <span className="wavy-underline">Tech Stack</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <Card key={index} variant="default" rotation={0}>
              <h3 className="font-kalam text-xl text-fg mb-4 flex items-center gap-2">
                <span>{category.icon}</span> {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`
                      px-3 py-1 font-patrick text-sm border-2 border-border
                      transition-all duration-200 hover:shadow-hardSm
                      ${
                        skill.variant === "hot"
                          ? "bg-accent text-white"
                          : skill.variant === "core"
                          ? "bg-blue text-white"
                          : "bg-white text-fg"
                      }
                    `}
                    style={{ borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px" }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Languages */}
        <div className="flex flex-wrap justify-center gap-4">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-3 bg-white border-2 border-border"
              style={{ borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px" }}
            >
              <span className="text-2xl">{lang.flag}</span>
              <div>
                <p className="font-kalam text-fg">{lang.name}</p>
                <p className="font-patrick text-sm text-muted">{lang.level}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
