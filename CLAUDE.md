@AGENTS.md

# Emerson King — Personal Portfolio Website

## Project Overview
A personal portfolio website for Emerson King, styled after dilzafer.com's minimalist, typography-forward aesthetic. Single-page site with anchor navigation, smooth animations, and an interactive animated grid background on the hero section.

## Tech Stack
- **Next.js 16** (App Router, TypeScript, `src/` directory)
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations (letter reveal, scroll-triggered, menu transitions)
- **Lucide React** for icons (note: lucide-react does NOT export brand icons like `Github` or `Linkedin` — use inline SVGs for those)
- **21st Magic MCP** was used to generate component inspiration (carousel, grid background)

## Design System
- **MONOCHROMATIC ONLY**: Black, white, grey, silver — no other colors. All zinc palette. User explicitly requested this.
- **Font**: Space Grotesk (via `next/font/google`, variable `--font-space-grotesk`)
- **Spacing**: `max-w-6xl` centered, `py-20 md:py-28` sections, `px-6 md:px-8`
- **Style**: Minimalist, typography-driven, content-focused — inspired by dilzafer.com
- **Section backgrounds**: White (hero, projects), `bg-zinc-50` (about), `bg-zinc-950` dark (experience, contact, footer)

## Site Structure (single page, anchor nav)
1. **Navbar** — sticky, backdrop blur, transparent-to-white on scroll, mobile hamburger with AnimatePresence
2. **Hero** — animated letter-by-letter name reveal, subtitle, bio, metric badges, profile image placeholder, flowing particle network + dot grid background (canvas-based, continuous animation + mouse-reactive)
3. **Experience** — infinite-scroll carousel (desktop: continuous rAF via `useAnimationFrame`, mobile: snap with dots)
4. **Projects & Honors** — project cards with external links, honors bullet list
5. **About** — narrative paragraph with highlighted key terms (bold zinc-900, no color)
6. **Contact** — segmented contact cards, social icon links
7. **Footer** — copyright + social icons

## Key Components

### `src/components/ui/AnimatedGridBackground.tsx`
Canvas-based animated background for hero section. Combines a subtle static dot grid with flowing particles that drift continuously and connect with lines. Mouse proximity causes particle attraction, brighter dots/connections. Fades to white at bottom. This is the signature visual effect.

### `src/components/ui/AnimatedText.tsx`
Letter-by-letter text reveal using Framer Motion. Each character animates from blur(12px) + translateY(40%) + opacity(0). Uses `useInView` for scroll triggering.

### `src/components/ui/ExperienceCarousel.tsx`
Dual-mode carousel: desktop uses `useAnimationFrame` from framer-motion for continuous smooth scroll; mobile uses `motion.div` animate with spring for card-by-card snap + dot indicators. Cards are tripled for seamless desktop looping.

### `src/components/ui/SocialIcon.tsx`
Uses inline SVGs for GitHub and LinkedIn (brand icons not in lucide-react), Mail from lucide-react.

### `src/lib/constants.ts`
All resume data centralized: NAV_ITEMS, EXPERIENCES, PROJECTS, HONORS, SKILLS, SOCIAL_LINKS, CONTACT_CHANNELS. Edit this file to update content.

## Resume Content (Emerson King)
- **Education**: University of Miami, BS Computer Engineering, 3.94 GPA, Presidential Scholar (full-tuition), May 2028
- **Experience**: Research Engineer at Sylvester Cancer Center / George Lab (current), Office Assistant at UM (current), Cybersecurity Bootcamp at Assumption U, Weston Nurseries
- **Projects**: Teamdle (teamdle.com), The George Lab Platform (thegeorgelab.vercel.app)
- **Contact**: emk233@miami.edu, linkedin.com/in/emersonking1, github.com/emersonking1

## Current State
- All sections built and functional
- Build passes with zero errors (`npm run build`)
- Profile photo placeholder — user needs to add their photo to `public/images/` and update HeroSection to use `next/image`
- About bio drafted from resume — user may want to customize
- Ready for Vercel deployment

## File Structure
```
src/
  app/
    layout.tsx              # Root layout, Space Grotesk font, metadata
    page.tsx                # Main page assembling all sections
    globals.css             # Tailwind v4 directives, CSS vars, smooth scroll
  components/
    layout/
      Navbar.tsx            # Sticky nav + mobile hamburger
      Footer.tsx            # Copyright + social icons
    sections/
      HeroSection.tsx       # Name animation, metrics, grid bg, image placeholder
      ExperienceSection.tsx # Carousel wrapper
      ProjectsSection.tsx   # Project cards + honors list
      AboutSection.tsx      # Narrative bio paragraph
      ContactSection.tsx    # Contact cards + social links
    ui/
      AnimatedGridBackground.tsx  # Canvas interactive dot grid
      AnimatedText.tsx            # Letter-by-letter reveal
      ExperienceCarousel.tsx      # Infinite scroll carousel
      ExperienceCard.tsx          # Experience card component
      SectionHeading.tsx          # Animated section title with bar
      MetricBadge.tsx             # Stat badge (pill style)
      SocialIcon.tsx              # Social link with icon
  lib/
    constants.ts            # All resume/content data
    utils.ts                # cn() utility
```
