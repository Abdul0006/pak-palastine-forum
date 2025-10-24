# Pak-Palestine Forum

A fully responsive, animated, and visually striking website for the "Pak-Palestine Forum" built with Next.js 14, Tailwind CSS, and Framer Motion.

## Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Setup Instructions](#setup-instructions)
- [Available Scripts](#available-scripts)
- [Admin Workflow](#admin-workflow)
- [Color Palette](#color-palette)

## Project Overview
This website serves as a platform for the Pak-Palestine Forum, featuring:
- Dynamic content management system
- Responsive design optimized for all devices
- Smooth animations and transitions
- Solidarity-focused design using Palestinian flag colors

## Features
- **Homepage** with hero section, about us, and latest updates
- **Blogs & Updates** page with dynamic content display
- **Join Us** page with contact form
- **Admin panel** for content management
- Responsive design for all screen sizes
- Animations and transitions using Framer Motion
- Palestinian flag color palette for design consistency

## Tech Stack
- **Next.js 14** (with App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **ESLint** for linting

## Project Structure
```
src/
├── app/                 # Next.js App Router pages
│   ├── (auth)/          # Authenticated routes (if any)
│   ├── admin/           # Admin panel
│   ├── api/             # API routes
│   ├── blogs/           # Blog posts page
│   ├── join/            # Join Us page
│   ├── globals.css      # Global styles
│   └── layout.tsx       # Root layout
├── components/          # Reusable components
├── lib/                 # Utility functions and data
└── types/               # TypeScript type definitions
```

## Deployment

### Deploy on Vercel
This project is optimized for deployment on Vercel:

1. Push the code to your GitHub repository
2. Connect your GitHub repository to Vercel
3. Configure the project with the following settings:
   - Framework Preset: Next.js
   - Build Command: `next build`
   - Output Directory: `.next`

### Environment Variables
For production deployment, set the following environment variables:
```
ADMIN_PASSWORD=your_admin_password_here
NODE_ENV=production
```

## Setup Instructions

### Prerequisites
- Node.js 18 or higher
- npm, yarn, or pnpm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Abdul0006/pak-palastine-forum.git
   cd pak-palestine-forum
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

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check for code issues

## Admin Workflow

The admin panel allows authorized users to manage blog posts and updates:

1. Navigate to `/admin/login`
2. Login with the admin credentials (default password: `admin123`)
3. Use the form to create new blog posts with:
   - Title
   - Content (using a text area)
   - Date
   - Optional image URL
4. The new post will appear on the Blogs & Updates page and the homepage's "Latest Updates" section

The admin panel implements basic UI protection but should be enhanced with proper authentication for production use.

## Color Palette

This project uses the official Palestinian flag colors:
- **Red:** `#CE1126`
- **Black:** `#000000`
- **White:** `#FFFFFF`
- **Green:** `#007A3D`

## Components Documentation

### Layout Components
- `MainLayout`: The main layout component that wraps all pages with header and footer
- `Navigation`: Responsive navigation with mobile menu toggle
- `Hero`: Animated hero section for the homepage

### Content Components
- `BlogCard`: Displays individual blog posts with title, date, and excerpt
- `LatestUpdates`: Shows the latest blog posts on the homepage
- `ContactForm`: Contact form for the "Join Us" page

### Admin Components
- `AdminForm`: Form for creating new blog posts in the admin panel
- `ProtectedRoute`: Basic UI protection for admin routes