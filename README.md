# Kyomonik Portfolio

A hand-drawn style portfolio website built with Next.js 14, Tailwind CSS, and a unique sketch-inspired design system.

## Features

- 🎨 **Hand-drawn Design System** - Unique wobbly borders, hard shadows, and organic shapes
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **Next.js 14** - App Router with server-side rendering
- 🎭 **Custom Animations** - Scroll reveals, hover effects, and playful interactions
- 🌙 **Paper Texture** - Dot-pattern background simulating paper grain
- 🔤 **Google Fonts** - Kalam & Patrick Hand for authentic handwritten feel

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/kyomonik-beep/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Deploy to Vercel

The easiest way to deploy this portfolio is to use the [Vercel Platform](https://vercel.com):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your project into Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy"

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kyomonik-beep/portfolio)

## Customization

### Personal Information

Edit `lib/data.ts` to update:
- Personal details (name, role, location)
- Work experience
- Projects
- Skills
- Education
- Achievements
- Testimonials
- Volunteer work
- Social links

### Design System

Customize the hand-drawn design system in `tailwind.config.ts`:
- Colors (bg, fg, muted, accent, blue, yellow)
- Shadows (hard, hardLg, hardSm)
- Border radius (wobbly, wobblyMd, wobblyBtn)
- Fonts and animations

### Styling

Global styles are in `app/globals.css`:
- Paper texture background
- Wavy underlines
- Tape and tack decorations
- Speech bubble tails
- Scroll reveal animations

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Main page
├── components/
│   ├── sections/            # Page sections
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   ├── Achievements.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Volunteer.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── ui/                  # Reusable components
│       ├── Button.tsx
│       ├── Card.tsx
│       └── SectionTag.tsx
├── lib/
│   └── data.ts              # Portfolio content
├── tailwind.config.ts       # Tailwind configuration
├── next.config.ts           # Next.js configuration
└── package.json
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v3
- **Language**: TypeScript
- **Fonts**: Google Fonts (Kalam, Patrick Hand)
- **Deployment**: Vercel-ready

## License

MIT License - feel free to use this template for your own portfolio!

---

Built with ❤️ by [Kyomonik](https://github.com/kyomonik-beep)
