import { useState, useEffect } from "react";
import "./App.css";

const workExperience = [
  { icon: "💈", title: "Barber Shop", role: "UI/UX Designer", period: "2022 – Present", tag: "Full-time" },
  { icon: "🏨", title: "Euphoria", role: "Product Designer", period: "2021 – 2022", tag: "Full-time" },
  { icon: "🎮", title: "Gamer Shop", role: "Junior Designer", period: "2020 – 2021", tag: "Current" },
  { icon: "📱", title: "CIB on the Mobile", role: "Design Intern", period: "2019 – 2020", tag: "Internship" },
];

const projects = [
  {
    title: "Gamer Shop Platform",
    desc: "Your ultimate destination for games, accessories, and the latest gaming gear. Discover top products at great prices and level up your gaming experience. Implemented with smooth micro-interactions, complex search systems, and high performance.",
    tags: ["React", "Node.js", "Spotify API", "TypeScript"],
  },
  {
    title: "E-Commerce Experience",
    desc: "A luxury design system and shopping flow tailored for high-end boutique brands. Focused on fluid screen transitions, micro-animations, and minimal checkout processes that increase conversion rates by 25%.",
    tags: ["Next.js", "Tailwind", "REST API", "Figma"],
    reverse: true,
  },
];

const skills = [
  { name: "React / Next.js", level: 92, category: "Frontend" },
  { name: "Node.js / APIs",  level: 75, category: "Backend"   },
  { name: "Figma & Design Systems", level: 85, category: "Design" },
  { name: "TypeScript", level: 80, category: "Frontend" },
  { name: "UI/UX Prototyping", level: 90, category: "Design" },
  { name: "Database Design", level: 70, category: "Backend" },
];

const stats = [
  { num: "0", label: "Years Experience" },
  { num: "2", label: "Projects Shipped" },
  { num: "3",  label: "Happy Clients"    },
  { num: "0",   label: "Design Awards"    },
];

const testimonials = [
  { quote: "Working with Merab was a great experience. He consistently delivered clean, responsive, and well-structured code while maintaining excellent communication throughout the project.", name: "Zura Mesxidze", role: "Google, Director", avatar: "👩‍💼" },
  { quote: "His attention to detail and problem-solving skills stood out from day one. Every feature was implemented efficiently and exceeded our expectations.", name: "Temo Tavdgiridze", role: "Cyber Academy, Teacher", avatar: "👨‍💻" },
  { quote: "A reliable developer who combines technical expertise with creativity. The final product was fast, modern, and exactly what we envisioned.", name: "Demid Facieshvili", role: "Main IT, Cyber Academy", avatar: "🧑‍🎨" },
];

const services = [
  { icon: "🎨", title: "UI / UX Design",    desc: "End-to-end product design from wireframes to polished high-fidelity interactive interfaces." },
  { icon: "⚛️",  title: "Frontend Dev",      desc: "React & Next.js applications with clean code, great performance, and smooth animations." },
  { icon: "📱", title: "Responsive Design", desc: "Mobile-first layouts that work flawlessly on every screen size and device." },
];

// Helper Component for Count-up Stat Cell
function StatCell({ num, label }) {
  const [count, setCount] = useState(0);
  const [ref, setRef] = useState(null);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const end = parseInt(num, 10);
          if (isNaN(end) || end === 0) {
            setCount(num);
            return;
          }
          const duration = 1500;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = progress * (2 - progress); // Easing out quad
            const currentVal = Math.floor(ease * end);
            setCount(currentVal);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(num);
            }
          };
          requestAnimationFrame(animate);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, num]);

  return (
    <div className="stat-cell" ref={setRef}>
      <div className="stat-num">{count}+</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// Helper Component for Testimonials Carousel
function TestimonialsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="testimonials-container">
      <div 
        className="testi-track" 
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {testimonials.map((t, i) => (
          <div className="testi-slide" key={i}>
            <div className="testi-card glass-panel">
              <div className="stars">★★★★★</div>
              <p className="testi-quote">"{t.quote}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="testi-controls">
        <button 
          className="control-btn" 
          onClick={() => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
          aria-label="Previous testimonial"
        >
          ←
        </button>
        <div className="slider-dots">
          {testimonials.map((_, i) => (
            <button 
              key={i} 
              className={`slider-dot ${i === activeIndex ? "active" : ""}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button 
          className="control-btn" 
          onClick={() => setActiveIndex((prev) => (prev + 1) % testimonials.length)}
          aria-label="Next testimonial"
        >
          →
        </button>
      </div>
    </div>
  );
}

// Helper Component for Skills Section
function SkillsSection() {
  const [activeTab, setActiveTab] = useState("All");
  const [visible, setVisible] = useState(false);
  const [ref, setRef] = useState(null);

  useEffect(() => {
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  const categories = ["All", "Frontend", "Backend", "Design"];
  const filteredSkills = activeTab === "All" 
    ? skills 
    : skills.filter(s => s.category === activeTab);

  return (
    <section id="skills" ref={setRef} className="reveal">
      <div className="section-label">Capabilities</div>
      <h2 className="section-title">Skills & Expertise</h2>

      <div className="skills-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`tab-btn ${activeTab === cat ? "active" : ""}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="skill-grid">
        {filteredSkills.map((s) => (
          <div className="skill-card glass-panel" key={s.name + activeTab}>
            <h4>{s.name}</h4>
            <div className="bar-wrap">
              <div 
                className="bar-fill" 
                style={{ width: visible ? `${s.level}%` : "0%" }} 
              />
            </div>
            <div className="skill-meta">
              <span>{s.category}</span>
              <span>{s.level}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track nav scrolled state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section for navigation highlighter
  useEffect(() => {
    const sections = ["home", "work", "projects", "skills", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0,
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // General reveal animations on scroll
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Highlight timeline items on scroll
  useEffect(() => {
    const timelineItems = document.querySelectorAll(".timeline-item");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }
        });
      },
      { threshold: 0.5, rootMargin: "-10% 0px -30% 0px" }
    );
    timelineItems.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Project Mouse Spotlight Tracking
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div className="app-container">
      {/* BACKGROUND GLOWS */}
      <div className="glow-orb orb-1" />
      <div className="glow-orb orb-2" />
      <div className="glow-orb orb-3" />

      {/* FLOATING NAVIGATION */}
      <nav className={scrolled ? "scrolled" : ""}>
        <a href="#home" className="logo">
          <span>✦</span> MD
        </a>
        <ul>
          <li>
            <a href="#home" className={activeSection === "home" ? "active" : ""}>
              Home
            </a>
          </li>
          <li>
            <a href="#work" className={activeSection === "work" ? "active" : ""}>
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" className={activeSection === "projects" ? "active" : ""}>
              Projects
            </a>
          </li>
          <li>
            <a href="#skills" className={activeSection === "skills" ? "active" : ""}>
              Skills
            </a>
          </li>
          <li>
            <a href="#contact" className={activeSection === "contact" ? "active" : ""}>
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot" />
            Available for work
          </div>

          <h1>
            Merab<br />
            <span className="highlight">Davitashvili</span>
          </h1>

          <p className="hero-sub">
            Software Engineer @ <span>Cyber Academy</span>
          </p>

          <p className="hero-desc">
            A self-taught UI/UX designer and software engineer. I design and build highly visual, meaningful, and delightful digital products that maintain an equilibrium between user needs and business goals.
          </p>

          <div className="hero-btns">
            <a href="#projects" className="btn-primary">View Work</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-wrapper">
            <div className="radar-ring" />
            <div className="radar-ring-mid" />
            <div className="radar-ring-inner">
              <div className="avatar-inner" />
            </div>
          </div>
        </div>
      </section>

      {/* WORK EXPERIENCE */}
      <section id="work" className="reveal">
        <div className="section-label">Experience</div>
        <h2 className="section-title">Work Journey</h2>
        
        <div className="timeline-container">
          <div className="timeline-line" />
          <div className="timeline-items">
            {workExperience.map((job, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-badge">{job.icon}</div>
                <div className="timeline-card glass-panel">
                  <h4>
                    <span>{job.title}</span>
                    <span className="period">{job.period}</span>
                  </h4>
                  <p className="role">{job.role}</p>
                  <div className="timeline-tag">{job.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="divider-section reveal">
        <p className="divider-text">
          I'm currently looking to join a <a href="#contact">cross-functional</a> team that values improving people's lives through accessible and visual design.
        </p>
      </div>

      {/* PROJECTS */}
      <section id="projects" className="reveal">
        <div className="section-label">Work</div>
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-list">
          {projects.map((p, i) => (
            <div 
              className={`project-card glass-panel ${p.reverse ? "reverse" : ""}`} 
              key={i}
              onMouseMove={handleMouseMove}
            >
              <div className="project-text">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map((t, j) => (
                    <span className="tag" key={j}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href="#">↗ Live Demo</a>
                  <a href="#">⌥ GitHub Source</a>
                </div>
              </div>
              
              <div className="project-preview">
                <div className="preview-mockup">
                  <div className="project-photo" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <SkillsSection />

      {/* STATS */}
      <section id="stats" className="reveal">
        <div className="stats-row">
          {stats.map((s, i) => (
            <StatCell key={i} num={s.num} label={s.label} />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="reveal">
        <div className="section-label">What People Say</div>
        <h2 className="section-title">Testimonials</h2>
        <TestimonialsSlider />
      </section>

      {/* SERVICES */}
      <section id="services" className="reveal">
        <div className="section-label">What I Offer</div>
        <h2 className="section-title">Services</h2>
        <div className="services-grid">
          {services.map((s, i) => (
            <div 
              className="srv-card glass-panel" 
              key={i}
              onMouseMove={handleMouseMove}
            >
              <div className="srv-icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section reveal">
        <div className="section-label">Contact</div>
        <h2 className="section-title">Get in Touch</h2>
        <div className="contact-inner">
          <p>
            If you want to collaborate on a digital product, discuss a project, or simply say hello, feel free to drop me an email or find me on socials!
          </p>
          <a href="mailto:merabdavitashvili326@gmail.com" className="contact-email">
            merabdavitashvili326@gmail.com
          </a>
          <div className="socials">
            {[
              { icon: "𝕏", url: "#" },
              { icon: "in", url: "#" },
              { icon: "gh", url: "#" },
              { icon: "🎨", url: "#" },
              { icon: "📸", url: "#" }
            ].map((s, i) => (
              <a href={s.url} className="social-link" key={i} aria-label={s.icon}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <span>✦ Portfolio 2026</span>
        <span>Designed & Built with ♥</span>
      </footer>
    </div>
  );
}