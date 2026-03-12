import { personalInfo } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 md:px-6 border-t-2 border-dashed border-border">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-kalam text-2xl text-fg mb-2">
          {personalInfo.name} ✏️
        </p>
        <p className="font-patrick text-fg/70 mb-4">
          {personalInfo.role} | {personalInfo.background}
        </p>
        <p className="font-patrick text-sm text-muted">
          © {currentYear} {personalInfo.name}. Made with ☕ in 🇸🇬 Singapore
        </p>
      </div>
    </footer>
  );
}
