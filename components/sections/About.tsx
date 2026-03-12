"use client";

import Card from "../ui/Card";
import SectionTag from "../ui/SectionTag";
import { aboutText, funFacts } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Tag */}
        <div className="mb-8">
          <SectionTag>About Me</SectionTag>
        </div>

        <div className="grid md:grid-cols-5 gap-8 md:gap-12">
          {/* Bio */}
          <div className="md:col-span-3">
            <h2 className="font-kalam text-3xl md:text-4xl text-fg mb-6">
              Crafting <span className="wavy-underline">Intelligent</span>{" "}
              Experiences
            </h2>
            <div className="font-patrick text-lg text-fg/80 space-y-4">
              {aboutText.split("\n\n").map((paragraph, index) => (
                <p key={index}>
                  {paragraph.includes("passionate") ? (
                    <>
                      {paragraph.split(" ").map((word, i) => {
                        if (
                          word.includes("Large") ||
                          word.includes("RAG") ||
                          word.includes("AI")
                        ) {
                          return (
                            <mark key={i} className="bg-yellow px-1 rounded">
                              {word}{" "}
                            </mark>
                          );
                        }
                        return <span key={i}>{word} </span>;
                      })}
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </div>
          </div>

          {/* Fun Facts Card */}
          <div className="md:col-span-2">
            <Card
              variant="yellow"
              rotation={-1}
              className="bounce-gentle"
            >
              <h3 className="font-kalam text-xl text-fg mb-4 flex items-center gap-2">
                <span>📝</span> Fun Facts
              </h3>
              <ul className="space-y-3">
                {funFacts.map((fact, index) => (
                  <li
                    key={index}
                    className="font-patrick text-fg/80 flex items-center gap-2"
                  >
                    {fact}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
