# Sandeep Kumar — AI-Native HR Tech Architect Portfolio

A premium executive portfolio built with Next.js 16, TypeScript, TailwindCSS 4, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Geist Sans & Geist Mono

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles, dark theme, glassmorphism
│   ├── layout.tsx           # Root layout with SEO metadata & structured data
│   └── page.tsx             # Main page composing all sections
├── components/
│   ├── navbar.tsx           # Fixed navbar with scroll detection
│   ├── hero-section.tsx     # Hero with brand pillars & CTAs
│   ├── about-section.tsx    # Leadership philosophy & technical skills
│   ├── ai-projects-section.tsx  # AI lab showcase (6 projects)
│   ├── case-study-section.tsx   # Enterprise transformation case studies
│   ├── architecture-section.tsx # Architecture thinking & operating model
│   ├── recognition-section.tsx  # Awards & thought leadership
│   ├── contact-section.tsx  # Contact & advisory CTA
│   ├── footer.tsx           # Footer
│   └── section-wrapper.tsx  # Reusable section layout component
├── lib/
│   ├── cn.ts               # className utility (clsx + tailwind-merge)
│   └── data.ts             # All portfolio content as structured data
└── package.json
```

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or deploy manually:

```bash
npm run build
npm run start
```

## Customization

All content lives in `lib/data.ts`. Update the data objects to modify:
- Site configuration & contact details
- AI project showcases
- Enterprise transformation case studies
- Architecture capabilities
- Operating model
- Recognition & awards
- Technical skills
# portfolio
