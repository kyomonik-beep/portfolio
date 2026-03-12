"use client";

import SectionTag from "../ui/SectionTag";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <SectionTag>Testimonials</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg mt-4">
            What People <span className="wavy-underline">Say</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="relative bg-white border-2 border-border p-6"
              style={{
                borderRadius: "20px 5px 15px 5px / 5px 15px 5px 20px",
                boxShadow: "4px 4px 0px 0px #2d2d2d",
                transform: `rotate(${index % 2 === 0 ? 1 : -1}deg)`,
              }}
            >
              {/* Quote */}
              <div className="mb-6 relative">
                <span className="absolute -top-2 -left-1 text-4xl text-accent/30 font-serif">
                  "
                </span>
                <p className="font-patrick text-fg/80 italic pl-4">
                  {testimonial.quote}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 flex items-center justify-center bg-accent text-white font-kalam border-2 border-border"
                  style={{ borderRadius: "50%" }}
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-kalam text-fg">{testimonial.name}</p>
                  <p className="font-patrick text-sm text-muted">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Speech Bubble Tail */}
              <div
                className="absolute -bottom-4 left-8 w-0 h-0"
                style={{
                  borderLeft: "12px solid transparent",
                  borderRight: "12px solid transparent",
                  borderTop: "12px solid white",
                }}
              />
              <div
                className="absolute -bottom-[18px] left-[30px] w-0 h-0"
                style={{
                  borderLeft: "10px solid transparent",
                  borderRight: "10px solid transparent",
                  borderTop: "10px solid #2d2d2d",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
