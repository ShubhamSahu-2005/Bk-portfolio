import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- Icons ---
const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const CodeIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>
);

const DatabaseIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
  </svg>
);

const CloudIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
  </svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const TerminalIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5"></polyline>
    <line x1="12" y1="19" x2="20" y2="19"></line>
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FCD34D] flex-shrink-0">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const SnowflakeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <line x1="12" y1="2" x2="12" y2="22"></line>
    <path d="M20 20 4 4"></path>
    <path d="M4 20 20 4"></path>
  </svg>
);

// --- Components ---

// Snowfall Component
const Snowfall = () => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isMobile = window.innerWidth < 768;

    // Set canvas size to window size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      isMobile = window.innerWidth < 768;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const snowflakes: any[] = [];
    const count = 100; // Increased count for better density with larger flakes

    for (let i = 0; i < count; i++) {
      snowflakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 2, // Bigger flakes: 2px to 5px
        d: Math.random() * count,
        a: Math.random() * 0.5 + 0.3 // Variable opacity: 0.3 to 0.8
      })
    }

    let animationId: number;
    let angle = 0;

    const updateSnow = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      angle += 0.01;
      const speedMultiplier = isMobile ? 0.3 : 1;

      for (let i = 0; i < count; i++) {
        const f = snowflakes[i];

        // Move
        // Vary speed based on size (larger falls slightly faster) and add some oscillation
        // Apply speed multiplier for mobile
        f.y += (Math.cos(angle + f.d) + 1 + f.r / 2) * speedMultiplier;

        // Desynchronized sway: utilize f.d to make each flake sway differently
        f.x += Math.sin(angle + f.d) * 2;

        // Reset
        if (f.x > canvas.width + 5 || f.x < -5 || f.y > canvas.height) {
          if (i % 3 > 0) { // 66.67% of the flakes
            snowflakes[i] = { ...f, x: Math.random() * canvas.width, y: -10 };
          } else {
            // If the flake is exiting from the right
            if (Math.sin(angle) > 0) {
              // Enter from the left
              snowflakes[i] = { ...f, x: -5, y: Math.random() * canvas.height };
            } else {
              // Enter from the right
              snowflakes[i] = { ...f, x: canvas.width + 5, y: Math.random() * canvas.height };
            }
          }
        }

        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.a})`;
        ctx.fill();
      }
      animationId = requestAnimationFrame(updateSnow);
    }

    updateSnow();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[1]" />;
};

// Navbar
interface NavbarProps {
  onNavigate: (page: 'home' | 'about', sectionId?: string) => void;
  currentPage: 'home' | 'about';
  isSnowing: boolean;
  onToggleSnow: () => void;
}

const Navbar = ({ onNavigate, currentPage, isSnowing, onToggleSnow }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const handleNavClick = (page: 'home' | 'about', sectionId?: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const handleContactClick = () => {
    setIsMobileMenuOpen(false);
    window.location.href = "mailto:shubhamsahu51222333@gmail.com";
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-16 flex items-center justify-center px-4 sm:px-8 text-slate-200">
      <div className="w-full max-w-[1200px] flex justify-between items-center">
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 font-bold text-lg z-50 relative text-white hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 bg-[#FCD34D] text-[#0B1026] rounded-full flex items-center justify-center">
            <StarIcon />
          </div>
          <span>Shubham Sahu</span>
        </button>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button onClick={() => handleNavClick('about')} className={`hover:text-[#FCD34D] transition-colors ${currentPage === 'about' ? 'text-[#FCD34D]' : ''}`}>About</button>
          <button onClick={() => handleNavClick('home', 'projects')} className="hover:text-[#FCD34D] transition-colors">Work</button>
          <button onClick={() => handleNavClick('home', 'skills')} className="hover:text-[#FCD34D] transition-colors">Expertise</button>
          <a
            href="https://drive.google.com/file/d/1Pq2roQViO6uzIxCyAxbOengDVS5moDdK/view?usp=sharing"
            className="hover:text-[#FCD34D] transition-colors flex items-center gap-1.5"

            title="Download Resume"
          >
            Resume
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
          </a>
        </div>

        <div className="flex items-center gap-4 z-50 relative">
          <button
            onClick={onToggleSnow}
            className={`p-2 rounded-full transition-colors ${isSnowing ? 'text-[#FCD34D] bg-white/10' : 'text-slate-400 hover:text-white'}`}
            title={isSnowing ? "Disable snow" : "Enable snow"}
          >
            <SnowflakeIcon />
          </button>
          <button onClick={handleContactClick} className="hidden sm:flex items-center gap-2 bg-[#FCD34D] text-[#0B1026] px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#fbbf24] transition-all">
            Get in touch
          </button>
          <button
            className="md:hidden p-2 text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`absolute top-0 left-0 w-full h-screen bg-[#0B1026]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 text-2xl font-medium text-white transition-all duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
      >
        <button onClick={() => handleNavClick('about')} className="hover:text-[#FCD34D] transition-colors">About</button>
        <button onClick={() => handleNavClick('home', 'projects')} className="hover:text-[#FCD34D] transition-colors">Work</button>
        <button onClick={() => handleNavClick('home', 'skills')} className="hover:text-[#FCD34D] transition-colors">Expertise</button>
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); alert("Resume download placeholder"); }}
          className="hover:text-[#FCD34D] transition-colors flex items-center gap-2"
        >
          Resume <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        </a>
        <button onClick={handleContactClick} className="bg-[#FCD34D] text-[#0B1026] px-8 py-4 rounded-full text-lg mt-4 font-bold">Get in touch</button>
      </div>
    </nav>
  );
};

// Hero Section
const Hero = ({ onNavigate }: { onNavigate: (page: 'home', sectionId?: string) => void }) => {
  return (
    <section className="relative pt-40 pb-20 px-4 flex flex-col items-center justify-center min-h-[90vh] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
          alt="Starry Night Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-black/20" />
      </div>

      <div className="relative z-10 max-w-4xl text-center space-y-8 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] drop-shadow-lg">
          Designing backend systems<br /> that scale under pressure
        </h1>
        <p className="text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md">
          I specialize in high-concurrency backend systems, distributed architectures, and data-intensive applications — focusing on performance, reliability, and long-term maintainability from day one.
        </p>
        <div className="pt-8">
          <button
            onClick={() => onNavigate('home', 'projects')}
            className="inline-flex items-center gap-2 bg-[#FCD34D] text-[#0B1026] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#fbbf24] hover:scale-105 transition-all duration-200 shadow-lg shadow-yellow-500/20"
          >
            View Projects
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
};

// Tech Stack Ticker
const TechStack = () => {
  const techs = [
    "Rust", "Postgres", "TypeScript", "JavaScript", "C++", "Vercel", "Netlify",
    "Cloudflare", "Node.js", "Next", "PNPM", "Express.js", "MongoDB", "Prisma",
    "Redis", "Github Actions", "Sentry", "CSS3", "HTML5", "React", "Docker", "Kubernetes"
  ];

  return (
    <div className="w-full py-12 border-y border-white/5 bg-[#060918]">
      <div className="max-w-[1200px] mx-auto px-6 mb-8 text-center">
        <p className="text-slate-400 font-medium text-sm tracking-wide uppercase">Core Technologies & Infrastructure</p>
      </div>
      <div className="overflow-hidden whitespace-nowrap">
        <div className="inline-flex animate-scroll gap-16 items-center">
          {[...techs, ...techs, ...techs].map((tech, i) => (
            <span key={i} className="text-xl md:text-2xl font-semibold text-slate-500 hover:text-[#FCD34D] transition-colors cursor-default">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

// Stats Section
const Stats = () => {
  return (
    <section className="py-24 px-4 bg-[#0B1026]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="col-span-1 md:col-span-2 bg-[#1B2541] border border-white/5 rounded-3xl p-10 flex flex-col justify-between min-h-[360px] relative overflow-hidden group hover:border-[#FCD34D]/30 transition-colors duration-300">
            <div className="relative z-10">
              <h3 className="text-4xl md:text-5xl font-light mb-4 text-[#FCD34D]">
                99.9%
              </h3>
              <p className="text-slate-300 text-lg">Uptime & System Reliability</p>
            </div>
            <div className="absolute right-0 bottom-0 w-2/3 h-full bg-gradient-to-l from-[#0B1026]/50 to-transparent transform translate-x-10 translate-y-10 group-hover:translate-x-5 transition-transform duration-500">
              <div className="absolute bottom-10 right-10 w-full h-32 bg-[#FCD34D]/10 rounded-tl-xl"></div>
              <div className="absolute bottom-10 right-24 w-full h-48 bg-[#FCD34D]/10 rounded-tl-xl"></div>
              <div className="absolute bottom-10 right-38 w-full h-24 bg-[#FCD34D]/10 rounded-tl-xl"></div>
            </div>
          </div>

          <div className="col-span-1 bg-[#1B2541] border border-white/5 rounded-3xl p-10 flex flex-col justify-between min-h-[360px] hover:border-[#FCD34D]/30 transition-colors duration-300">
            <div>
              <div className="w-12 h-12 bg-[#FCD34D] text-[#0B1026] rounded-full flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
              </div>
              <h3 className="text-2xl font-medium mb-2 text-white">Low Latency</h3>
              <p className="text-slate-400">Optimized algorithms and database queries for millisecond response times.</p>
            </div>
          </div>

          <div className="col-span-1 bg-[#1B2541] border border-white/5 rounded-3xl p-10 flex flex-col justify-between min-h-[360px] hover:border-[#FCD34D]/30 transition-colors duration-300">
            <div>
              <div className="w-12 h-12 bg-[#FCD34D] text-[#0B1026] rounded-full flex items-center justify-center mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
              <h3 className="text-2xl font-medium mb-2 text-white">Zero Trust Security</h3>
              <p className="text-slate-400">Implementing strict authentication protocols and encrypted data flows.</p>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 bg-[#060918] border border-white/5 rounded-3xl p-10 flex flex-col justify-center min-h-[360px] text-white relative overflow-hidden group hover:border-[#FCD34D]/30 transition-colors duration-300">
            <div className="relative z-10 max-w-lg">
              <h3 className="text-3xl md:text-4xl font-light mb-6 leading-tight text-white">
                "Engineered for scale. Built for reliability."
              </h3>
              <p className="text-slate-400 text-lg">
                While I work across the full stack, my passion lies in optimizing queries, designing microservices, and ensuring system resilience.
              </p>
            </div>
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#FCD34D_1px,transparent_1px)] [background-size:16px_16px]"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

// Skills Section
const Skills = () => {
  const [activeItem, setActiveItem] = useState<number | null>(0);

  const items = [
    {
      title: "Backend Systems",
      description: "Designing robust APIs and microservices with Rust, Node.js, and C++. Deep expertise in SQL (Postgres) optimization, NoSQL (Mongo) data modeling, and high-performance Redis caching strategies.",
      icon: <DatabaseIcon />
    },
    {
      title: "DevOps & Cloud",
      description: "Orchestrating containerized applications with Kubernetes and Docker. Managing CI/CD pipelines via Github Actions and deploying serverless infrastructure on AWS and Cloudflare.",
      icon: <CloudIcon />
    },
    {
      title: "Frontend Engineering",
      description: "Connecting complex backends to clean, functional UIs using React, Next.js, and Tailwind CSS. Focusing on state management and efficient data fetching.",
      icon: <CodeIcon />
    }
  ];

  return (
    <section id="skills" className="py-24 px-4 bg-[#0B1026]">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-light mb-6 text-white">
            Technical<br />Infrastructure
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            I build the engines that power the web. My focus is on creating backend architectures that are not just functional, but efficient, secure, and maintainable at scale.
          </p>
          <div className="mt-12">
            <a href="mailto:shubhamsahu51222333@gmail.com" className="text-[#FCD34D] font-medium border-b border-[#FCD34D] pb-1 hover:opacity-70 transition-opacity">
              Discuss your architecture
            </a>
          </div>
        </div>

        <div className="md:w-1/2 flex flex-col gap-4">
          {items.map((item, index) => (
            <div
              key={index}
              className={`border border-white/10 rounded-2xl p-6 cursor-pointer transition-all duration-300 ${activeItem === index ? 'bg-[#1B2541] border-[#FCD34D]/30 shadow-sm' : 'hover:bg-white/5'}`}
              onClick={() => setActiveItem(activeItem === index ? null : index)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${activeItem === index ? 'bg-[#FCD34D] text-[#0B1026]' : 'bg-[#0B1026] text-slate-400'}`}>
                    {item.icon}
                  </div>
                  <h3 className={`text-xl font-medium ${activeItem === index ? 'text-[#FCD34D]' : 'text-white'}`}>{item.title}</h3>
                </div>
                <div className={`transform transition-transform duration-300 ${activeItem === index ? 'rotate-180 text-[#FCD34D]' : 'text-slate-500'}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
              </div>

              <div className={`overflow-hidden transition-all duration-300 ${activeItem === index ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                <p className="text-slate-300 leading-relaxed pl-[60px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Section
const Projects = () => {
  const projects = [
    {
      category: "REAL-TIME SYSTEMS",
      title: "Barbara —Real-Time Video Conferencing Platform",
      readTime: "NODE.JS · WEBRTC · SOCKET.IO",
      image: "https://res.cloudinary.com/ddrmjmjv9/image/upload/v1742928406/Screenshot_2025-03-26_001559_wdtl9o.png",
      github: "https://github.com/ShubhamSahu-2005/Barbara",
      live: "https://barbara-msg.vercel.app/"
    },
    {
      category: "FINTECH · PAYMENTS",
      title: "SacchiSewa — Digital Donations & Payment Platform",
      image: "https://res.cloudinary.com/ddrmjmjv9/image/upload/v1767896574/Screenshot_2026-01-08_235054_t6x8el.png",
      readTime: "Node.js • RazorPay• MongoDB",
      live: "https://sacchisewa.org/"
    },
    {
      category: "E-COMMERCE ·ADMIN SYSTEM",
      title: "EzWoods —Scalable Furniture E-Comm Platform",
      readTime: "NEXT.JS · NODE.JS · MONGODB",
      image: "https://res.cloudinary.com/ddrmjmjv9/image/upload/v1767896837/Screenshot_2025-09-13_191241_bjwyts.png",

      live: "https://www.ezwoods.in/"
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-[#060918]">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-light text-white mb-4">Featured Projects</h2>
            <p className="text-slate-400">Selected backend-intensive systems spanning fintech and analytics.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="overflow-hidden rounded-2xl mb-6 bg-[#1B2541] aspect-[4/3] relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out opacity-80 group-hover:opacity-100"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-black rounded-full hover:bg-[#FCD34D] transition-colors" title="View Code">
                    <GithubIcon />
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-black rounded-full hover:bg-[#FCD34D] transition-colors" title="Live Demo">
                    <ExternalLinkIcon />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs font-medium text-[#FCD34D] mb-2 uppercase tracking-wide">
                <span>{project.category}</span>
                <span className="w-1 h-1 bg-[#FCD34D] rounded-full"></span>
                <span className="text-slate-400">{project.readTime}</span>
              </div>
              <h3 className="text-xl font-medium text-white group-hover:text-[#FCD34D] transition-colors">
                {project.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer
interface FooterProps {
  onNavigate: (page: 'home' | 'about', sectionId?: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => {
  return (
    <footer id="contact" className="bg-[#1B2541] text-white pt-24 pb-12 px-4 rounded-t-[40px] mt-12 mx-2 md:mx-4 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1">
            <h4 className="font-medium text-lg mb-6 opacity-90 text-[#FCD34D]">Services</h4>
            <ul className="space-y-4 text-slate-300">
              <li><button onClick={() => onNavigate('home', 'skills')} className="hover:text-white transition-colors text-left">Backend Architecture</button></li>
              <li><button onClick={() => onNavigate('home', 'skills')} className="hover:text-white transition-colors text-left">API Development</button></li>
              <li><button onClick={() => onNavigate('home', 'skills')} className="hover:text-white transition-colors text-left">Database Optimization</button></li>
              <li><button onClick={() => onNavigate('home', 'skills')} className="hover:text-white transition-colors text-left">Cloud Infrastructure</button></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-medium text-lg mb-6 opacity-90 text-[#FCD34D]">Social</h4>
            <ul className="space-y-4 text-slate-300">
              <li><a href="https://github.com/ShubhamSahu-2005/" className="hover:text-white transition-colors">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/shubham-developer3000/" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="https://x.com/Shubham_Sahu005" className="hover:text-white transition-colors">Twitter / X</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-medium text-lg mb-6 opacity-90 text-[#FCD34D]">I,Me,Myself</h4>
            <ul className="space-y-4 text-slate-300">
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors text-left">About</button></li>
              <li><a href="https://drive.google.com/file/d/1Pq2roQViO6uzIxCyAxbOengDVS5moDdK/view?usp=sharing" className="hover:text-white transition-colors">Resume</a></li>
              <li><a href="mailto:shubhamsahu51222333@gmail.com" className="hover:text-white transition-colors text-left">Contact</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-medium text-lg mb-6 opacity-90 text-[#FCD34D]">Availability</h4>
            <p className="text-slate-300">
              Currently accepting new projects for Q2 2026.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full text-sm border border-white/10">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span>Available for hire</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
          <p>© 2026 Shubham Sahu. All rights reserved.</p>

        </div>
      </div>
    </footer>
  );
};

// --- Page Components ---

const HomePage = ({ onNavigate }: { onNavigate: (page: 'home' | 'about', sectionId?: string) => void }) => {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <TechStack />
      <Stats />
      <Skills />
      <Projects />
    </>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-32 pb-24 px-4 bg-[#0B1026] min-h-screen">
      <div className="max-w-[1200px] mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-16 tracking-tight">About Me</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h3 className="text-2xl font-medium text-[#FCD34D]">The Engineer Behind the Code</h3>
            <div className="prose prose-lg prose-invert text-slate-300">
              <p>
                I’m a Full Stack Engineer with a deliberate bias toward backend systems. While I value thoughtful UI, my real focus is on what makes products reliable at scale — server architecture, data modeling, and deployment strategy.
              </p>
              <p>
                My journey started with a simple question: how does data move across the world in milliseconds and still stay consistent, secure, and available? That curiosity turned into a habit of building systems that handle real-world load, not just happy paths.
              </p>
              <p>
                I design and ship backend architectures that prioritize performance, fault tolerance, and long-term maintainability. From optimizing database queries and designing APIs to orchestrating distributed services, I focus on solving the hard problems so the user experience stays effortless.
              </p>
            </div>

            <div className="pt-8 flex gap-12 border-t border-white/10">
              <div>
                <span className="block text-4xl font-bold text-white mb-2">1+</span>
                <span className="text-sm text-slate-400 uppercase tracking-wider">Years Experience</span>
              </div>
              <div>
                <span className="block text-4xl font-bold text-white mb-2">20+</span>
                <span className="text-sm text-slate-400 uppercase tracking-wider">Systems Built</span>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="bg-[#1B2541] rounded-2xl p-8 border border-white/5">
              <TerminalIcon />
              <h4 className="text-xl font-bold text-white mt-6 mb-4">Engineering Philosophy</h4>
              <ul className="space-y-3 text-slate-300">
                <li className="flex gap-3">
                  <CheckIcon /> <span><b>Performance is a feature.</b> Latency directly impacts user retention.</span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon /> <span><b>Simplicity scales.</b> Complex systems fail in complex ways.</span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon /> <span><b>Security by design.</b> Never an afterthought.</span>
                </li>
              </ul>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 border border-white/10">
              <img
                src="https://res.cloudinary.com/ddrmjmjv9/image/upload/v1767897565/WhatsApp_Image_2026-01-09_at_00.07.46_wunk1t.jpg"
                alt="Coding workspace"
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-medium">Workspace Setup</p>
                <p className="text-slate-400 text-sm">Where the backend magic happens.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');
  const [isSnowing, setIsSnowing] = useState(true);

  // Handle navigation and scrolling
  const navigate = (page: 'home' | 'about', sectionId?: string) => {
    setCurrentPage(page);

    // Using setTimeout to ensure the DOM has updated (if switching pages) before scrolling
    setTimeout(() => {
      if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const toggleSnow = () => {
    setIsSnowing(prev => !prev);
  };

  return (
    <div className="w-full bg-[#0B1026] text-white">
      {isSnowing && <Snowfall />}
      <Navbar
        onNavigate={navigate}
        currentPage={currentPage}
        isSnowing={isSnowing}
        onToggleSnow={toggleSnow}
      />

      {currentPage === 'home' ? (
        <HomePage onNavigate={navigate} />
      ) : (
        <AboutPage />
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
};

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);