"use client";

import Card from "../ui/Card";
import SectionTag from "../ui/SectionTag";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="py-16 md:py-20 px-4 md:px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <SectionTag>Achievements</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg mt-4">
            Proud <span className="wavy-underline">Moments</span>
          </h2>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              variant="default"
              rotation={0}
              className="text-center"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-yellow border-2 border-border"
                style={{
                  borderRadius: "50%",
                  boxShadow: "3px 3px 0px 0px #2d2d2d",
                }}
              >
                <span className="text-2xl">{achievement.icon}</span>
              </div>
              <h3 className="font-kalam text-lg text-fg mb-2">
                {achievement.title}
              </h3>
              <p className="font-patrick text-sm text-fg/70">
                {achievement.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
