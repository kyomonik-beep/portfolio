"use client";

import Card from "../ui/Card";
import SectionTag from "../ui/SectionTag";
import { volunteer } from "@/lib/data";

export default function Volunteer() {
  return (
    <section id="volunteer" className="py-16 md:py-20 px-4 md:px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <SectionTag>Volunteer</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg mt-4">
            Giving <span className="wavy-underline">Back</span>
          </h2>
        </div>

        {/* Volunteer List */}
        <div className="space-y-4">
          {volunteer.map((item) => (
            <Card
              key={item.id}
              variant="default"
              rotation={0}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <h3 className="font-kalam text-lg text-fg">{item.title}</h3>
                  <p className="font-patrick text-fg/70">{item.description}</p>
                </div>
              </div>
              <span
                className={`self-start sm:self-center px-3 py-1 font-patrick text-sm border-2 border-border ${item.tagColor}`}
                style={{ borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px" }}
              >
                {item.tag}
              </span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
