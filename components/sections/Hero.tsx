"use client";

import Button from "../ui/Button";
import Card from "../ui/Card";
import { personalInfo, stats, badges } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen pt-24 pb-16 md:pt-32 md:pb-20 px-4 md:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Column */}
          <div className="order-2 md:order-1">
            {/* Eyebrow */}
            <p className="font-patrick text-muted text-lg mb-4">
              Currently open to opportunities in Singapore 🇸🇬
            </p>

            {/* Name & Role */}
            <h1 className="font-kalam text-4xl md:text-5xl lg:text-6xl text-fg mb-4 leading-tight">
              Hi, I'm{" "}
              <span className="text-accent">{personalInfo.name}</span>
              <span className="exclaim">!</span>
              <br />
              <span className="wavy-underline">{personalInfo.role}</span>
            </h1>

            {/* Subtitle */}
            <p className="font-patrick text-lg md:text-xl text-fg/80 mb-6 max-w-lg">
              Fullstack developer turned AI engineer, building intelligent systems
              that bridge cutting-edge research with practical products.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {badges.map((badge, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-muted border-2 border-border font-patrick text-sm"
                  style={{ borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px" }}
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 relative">
              <Button href="#projects" variant="primary">
                View My Work
              </Button>
              <Button href="#contact" variant="secondary">
                Get In Touch
              </Button>

              {/* Decorative Arrow - Desktop Only */}
              <svg
                className="hidden lg:block absolute -right-16 top-16 w-24 h-16 text-fg/30"
                viewBox="0 0 100 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 4"
              >
                <path d="M10 50 Q 30 20, 50 30 Q 70 40, 90 20" />
                <path d="M85 15 L 90 20 L 85 25" />
              </svg>
            </div>
          </div>

          {/* Right Column - Avatar Card */}
          <div className="order-1 md:order-2 flex justify-center relative">
            <Card
              variant="default"
              decoration="tape"
              rotation={1.5}
              className="w-full max-w-sm p-6"
              hover={false}
            >
              <div className="flex flex-col items-center text-center">
                {/* Avatar Circle */}
                <div
                  className="w-32 h-32 mb-4 flex items-center justify-center bg-yellow border-[3px] border-border"
                  style={{
                    borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
                    boxShadow: "4px 4px 0px 0px #2d2d2d",
                  }}
                >
                  <span className="text-6xl">👨‍💻</span>
                </div>

                {/* Name & Role */}
                <h2 className="font-kalam text-2xl text-fg mb-1">
                  {personalInfo.name}
                </h2>
                <p className="font-patrick text-lg text-accent mb-1">
                  {personalInfo.role}
                </p>
                <p className="font-patrick text-muted flex items-center gap-1">
                  <span>📍</span> {personalInfo.location}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 w-full mt-6">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="bg-muted/50 p-3 border-2 border-border text-center"
                      style={{ borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px" }}
                    >
                      <p className="font-kalam text-xl text-accent">{stat.value}</p>
                      <p className="font-patrick text-sm text-fg/70">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Decorative Circle - Desktop Only */}
            <div
              className="hidden md:block absolute -bottom-8 -right-8 w-16 h-16 bg-accent/20 border-2 border-dashed border-accent rounded-full circle-bounce"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
