# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a NanoBanana clone - a Next.js application for AI-powered image generation using Gemini 2.5 Flash Image Preview API. The application allows users to upload reference images and generate variations, or create images from text prompts.

## Development Commands

- `npm run dev` - Start development server (runs on port 3000, or 3001 if 3000 is in use)
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint (requires configuration on first run)

## Architecture

### Tech Stack
- **Framework**: Next.js 15.2.4 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **UI Components**: Radix UI primitives via shadcn/ui
- **AI Integration**: OpenAI SDK connecting to OpenRouter API
- **Fonts**: Geist Sans and Mono

### Directory Structure
- `app/` - Next.js App Router pages and API routes
  - `app/api/generate/` - AI image generation API endpoint
  - `app/layout.tsx` - Root layout with fonts and analytics
  - `app/page.tsx` - Homepage with hero section
- `components/` - React components
  - `components/ui/` - shadcn/ui component library
  - `components/hero-section.tsx` - Main image generation interface
  - `components/banana-decoration.tsx` - Decorative element
- `lib/` - Utility functions
- `hooks/` - Custom React hooks
- `public/` - Static assets

### Key Features
1. **Image-to-Image Generation**: Upload up to 9 reference images with text prompts
2. **Text-to-Image Generation**: Generate images from text descriptions
3. **Real-time UI**: Loading states, error handling, progress indicators
4. **File Upload**: Drag-and-drop and click-to-upload functionality

### API Integration
- Uses OpenRouter API with Gemini 2.5 Flash Image Preview model
- API endpoint: `/api/generate` (POST)
- Accepts images (base64) and text prompts
- Environment variables in `.env.local`:
  - `OPENROUTER_API_KEY` - API key for OpenRouter
  - `NEXT_PUBLIC_SITE_URL` - Site URL for API headers
  - `NEXT_PUBLIC_SITE_NAME` - Site name for API headers

### Configuration Files
- `components.json` - shadcn/ui configuration with New York style
- `tsconfig.json` - TypeScript configuration with path aliases (@/*)
- `next.config.mjs` - Next.js config with build optimizations
- `tailwind.config.js` - Tailwind CSS configuration (if present)

### Dependencies
- Core: React 19, Next.js 15.2.4, TypeScript
- UI: All Radix UI components, Lucide React icons, class-variance-authority
- AI: OpenAI SDK v6.2.0
- Utils: clsx, tailwind-merge, date-fns
- Forms: react-hook-form, zod validation
- Analytics: Vercel Analytics

## Development Notes

- The project uses `--legacy-peer-deps` for npm installations due to React 19 compatibility
- ESLint configuration needs to be set up on first run
- TypeScript strict mode is enabled
- Build errors and TypeScript errors are ignored in production builds (configured in next.config.mjs)
- Images are unoptimized in Next.js config