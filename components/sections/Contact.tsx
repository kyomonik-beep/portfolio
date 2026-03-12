"use client";

import { useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import SectionTag from "../ui/SectionTag";
import { socialLinks } from "@/lib/data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend only - show success state
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-16 md:py-20 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <SectionTag>Contact</SectionTag>
          <h2 className="font-kalam text-3xl md:text-4xl text-fg mt-4">
            Let's <span className="wavy-underline">Connect</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column - Info */}
          <div>
            <h3 className="font-kalam text-2xl text-fg mb-4">
              Get in Touch
            </h3>
            <p className="font-patrick text-lg text-fg/80 mb-8">
              I'm always excited to connect with fellow builders, learners, and
              dreamers! Whether you have a project in mind, want to collaborate,
              or just want to say hi — drop me a message.
            </p>

            {/* Social Links */}
            <div className="space-y-3">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border-2 border-border hover:shadow-hard transition-all duration-200 group"
                  style={{ borderRadius: "12px 4px 10px 4px / 4px 10px 4px 12px" }}
                >
                  <span className="text-2xl">{link.icon}</span>
                  <div>
                    <p className="font-kalam text-fg group-hover:text-accent transition-colors">
                      {link.name}
                    </p>
                    <p className="font-patrick text-sm text-muted">
                      {link.username}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <Card
            variant="default"
            rotation={0.5}
            hover={false}
          >
            {isSubmitted ? (
              <div className="text-center py-8">
                <span className="text-5xl mb-4 block">🎉</span>
                <h4 className="font-kalam text-2xl text-fg mb-2">
                  Message Sent!
                </h4>
                <p className="font-patrick text-fg/70">
                  Thanks for reaching out. I'll get back to you soon!
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="secondary"
                  className="mt-6"
                >
                  Send Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-kalam text-fg mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 font-patrick bg-white border-2 border-border focus:border-blue focus:ring-2 focus:ring-blue/20 outline-none transition-all"
                    style={{ borderRadius: "12px 4px 10px 4px / 4px 10px 4px 12px" }}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-kalam text-fg mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 font-patrick bg-white border-2 border-border focus:border-blue focus:ring-2 focus:ring-blue/20 outline-none transition-all"
                    style={{ borderRadius: "12px 4px 10px 4px / 4px 10px 4px 12px" }}
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-kalam text-fg mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 font-patrick bg-white border-2 border-border focus:border-blue focus:ring-2 focus:ring-blue/20 outline-none transition-all resize-none"
                    style={{ borderRadius: "12px 4px 10px 4px / 4px 10px 4px 12px" }}
                    placeholder="What's on your mind?"
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  Send Message 🚀
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
