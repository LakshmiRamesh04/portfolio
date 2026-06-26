# Lakshmi M R | Premium Cinematic Data Analyst Portfolio

A production-ready, premium cinematic portfolio website built with modern web technologies. Featuring stunning animations, glassmorphism design, and responsive layouts.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP ScrollTrigger
- **3D/Particles**: Three.js particles
- **Smooth Scrolling**: Lenis
- **Icons**: React Icons
- **Deployment**: Vercel

## ✨ Features

### Design System
- **Dark Luxury Aesthetic**: #050505 background with #ff8c42 accent orange
- **Glassmorphism Cards**: Semi-transparent cards with backdrop blur effects
- **Soft Glowing Typography**: Premium text rendering with subtle glow effects
- **Apple-inspired Animations**: Smooth, premium motion design
- **Fully Responsive**: Mobile-first design that works on all devices

### Interactive Elements
- Animated particle background
- Smooth page scrolling with Lenis
- GSAP ScrollTrigger animations
- Hover effects on cards and buttons
- Fade-up transitions on scroll
- Parallax scrolling effects
- Floating particles and glow effects
- Card tilt interactions

### Sections
1. **Hero**: Eye-catching introduction with professional avatar
2. **About**: Personal story and professional background
3. **Skills**: Technical expertise organized by category
4. **Experience**: Work history and achievements
5. **Projects**: Featured portfolio projects
6. **Achievements**: Key metrics and accomplishments
7. **Contact**: Social links and contact information

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles and utilities
│   └── providers.tsx        # Lenis smooth scroll provider
├── components/
│   ├── Navigation.tsx       # Top navigation bar
│   ├── ParticleBackground.tsx  # Canvas particle effect
│   ├── Button.tsx           # Reusable button component
│   ├── Card.tsx             # Glassmorphism card component
│   ├── Badge.tsx            # Skill badge component
│   ├── Heading.tsx          # Typography heading component
│   ├── Section.tsx          # Section wrapper component
│   └── sections/
│       ├── Hero.tsx         # Hero section
│       ├── About.tsx        # About section
│       ├── Skills.tsx       # Skills section
│       ├── Experience.tsx   # Experience & Education
│       ├── Projects.tsx     # Projects section
│       ├── Achievements.tsx # Achievements section
│       └── Contact.tsx      # Contact section
├── lib/
│   ├── config.ts            # Portfolio data & site config
│   ├── animations.ts        # Animation definitions
│   └── utils.ts             # Utility functions
└── hooks/
    ├── useScrollTrigger.ts  # Scroll animation hook
    └── useGSAPScrollTrigger.ts  # GSAP scroll trigger hook
```

## 🎨 Customization

### Update Portfolio Data
Edit `src/lib/config.ts` to customize:
- Personal information (name, email, social links)
- Hero section content
- Skills and expertise
- Work experience
- Projects
- Achievements
- Contact information

### Update Colors
Edit `tailwind.config.ts` to change:
- Background: `#050505`
- Accent: `#ff8c42`
- Text colors and gradients

### Add Your Avatar
Replace the avatar placeholder in `src/components/sections/Hero.tsx` with your professional image:
```tsx
<Image
  src="/avatar.png"
  alt="Lakshmi M R"
  width={400}
  height={400}
  className="rounded-full"
/>
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/LakshmiRamesh04/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 Available Scripts

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npm run type-check

# Format code
npm run format
```

## 🔍 SEO Optimization

- Meta tags for social sharing
- Open Graph and Twitter Card support
- Semantic HTML structure
- Mobile-friendly viewport settings
- Fast page load times
- Accessibility features

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels where appropriate
- Keyboard navigation support
- Focus visible states
- Color contrast compliance
- Screen reader friendly

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions
- Optimized images for all screen sizes
- Responsive typography

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel automatically deploys on every push
4. Configure environment variables in Vercel dashboard

```bash
# Environment variables (.env.local)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME=Lakshmi M R | Data Analyst
```

### Other Platforms

- **Netlify**: Connect GitHub repo and use build command `next build && next export`
- **GitHub Pages**: Configure Next.js export in `next.config.ts`
- **Docker**: Create Dockerfile for containerized deployment

## 📊 Performance

- Core Web Vitals optimized
- Image optimization with Next.js Image component
- CSS minification with Tailwind
- JavaScript code splitting
- Lazy loading for sections
- Caching strategies configured

## 🔐 Security

- XSS protection headers
- CSRF protection
- CSP headers configured
- Secure dependencies
- Regular updates recommended

## 📄 License

MIT License - Feel free to use this template for your portfolio.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions, please reach out to:
- Email: lakshmiramesh4427@gmail.com
- GitHub: https://github.com/LakshmiRamesh04
- LinkedIn: https://www.linkedin.com/in/lakshmi-m-r-b9001b2a1

---

Built with ❤️ by Lakshmi M R | Data Analyst
