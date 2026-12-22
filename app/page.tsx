import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Server,
  ShoppingBag,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "E-COMMERCE · FULL STACK",
    title: "El Pan de Cada Día",
    description:
      "Plataforma de comercio electrónico para una panadería, con catálogo, carrito, checkout y herramientas para administrar productos, inventario y pedidos.",
    stack: ["Next.js", "React", "TypeScript", "Firebase", "Supabase", "Mercado Pago"],
    icon: ShoppingBag,
    className: "project-purple",
    repo: "https://github.com/XxprogunxX/panaderia-3",
    demo: "https://panaderiaelpandecadadia.shop",
    demoLabel: "Visitar sitio",
  },
  {
    number: "02",
    category: "PRODUCTIVIDAD · FRONTEND",
    title: "TASKFLOW",
    description:
      "Aplicación web para organizar actividades, priorizar tareas y dar seguimiento al progreso desde una interfaz adaptable.",
    stack: ["React", "TypeScript", "Vercel"],
    icon: Workflow,
    className: "project-blue",
    repo: "https://github.com/XxprogunxX/TASKFLOW",
    demo: "https://taskflow-zeta-five-79.vercel.app",
    demoLabel: "Ver demo",
  },
  {
    number: "03",
    category: "SAAS · BACKEND / FULL STACK",
    title: "OrderFlow",
    description:
      "MVP orientado a pequeños comercios que necesitan organizar los pedidos recibidos por canales digitales y simplificar su seguimiento.",
    stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Supabase"],
    icon: Server,
    className: "project-cyan",
    repo: "https://github.com/XxprogunxX/OrderFlow",
    demo: "https://order-flow-two-orcin.vercel.app",
    demoLabel: "Ver demo",
  },
  {
    number: "04",
    category: "INTELIGENCIA ARTIFICIAL",
    title: "Meal Matcher IA",
    description:
      "Sistema que identifica ingredientes a partir de imágenes y permite encontrar recetas. Incluye gestión de conjuntos de datos, entrenamiento y clasificación.",
    stack: ["Python", "Flask", "TensorFlow", "Keras", "SQLite"],
    icon: BrainCircuit,
    className: "project-green",
    repo: "https://github.com/XxprogunxX/Proyecto-de-IA",
    demo: null,
    iconLabel: "IA",
  },
  {
    number: "05",
    category: "DESARROLLO DE SOFTWARE · DESKTOP",
    title: "Audio Cleaner",
    description:
      "Aplicación de escritorio para analizar bibliotecas musicales y detectar archivos duplicados mediante hashes, huellas acústicas y análisis espectral.",
    stack: ["Python", "PyQt6", "SQLite", "Chromaprint", "FFT"],
    icon: AudioLines,
    className: "project-orange",
    repo: "https://github.com/XxprogunxX/AUDIO-CLEANER",
    demo: null,
  },
];

const skills = [
  {
    title: "Frontend",
    icon: Monitor,
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express", "Python", "Flask", "API REST"],
  },
  {
    title: "Bases de datos",
    icon: Terminal,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase", "SQLite"],
  },
  {
    title: "Herramientas",
    icon: Wrench,
    items: ["Git", "GitHub", "Docker", "Vercel", "Postman"],
  },
];

const experience = [
  {
    role: "Operador técnico de sonido e iluminación",
    company: "Sonido Venus",
    period: "2017 — Actualidad",
    description:
      "Apoyo técnico en operación de audio e iluminación para eventos. Experiencia práctica en preparación, configuración y resolución de problemas de equipos.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Javier Hernández, inicio">
          <span className="brand-mark">JH</span>
          <span>Javier Hernández<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#trayectoria">Trayectoria</a>
        </nav>
        <a className="header-contact" href="mailto:javierhdz754@gmail.com">
          Hablemos <ArrowUpRight size={16} />
        </a>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> PORTAFOLIO · 2026</div>
          <h1>Hola, soy <span>Javier</span>.<br />Construyo soluciones<br className="desktop-break" /> con software.</h1>
          <p className="hero-description">
            Estudiante de Ingeniería en Desarrollo y Gestión de Software,
            enfocado en crear aplicaciones web útiles, funcionales y bien construidas.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">Explorar proyectos <ArrowRight size={17} /></a>
            <a className="button button-ghost" href="mailto:javierhdz754@gmail.com"><Mail size={17} /> Contactarme</a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} /> Puebla, México</span>
            <span><Code2 size={15} /> Desarrollo Full Stack</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Ilustración abstracta de código">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <div className="code-window">
            <div className="window-bar"><span /><span /><span /><small>javier.tsx</small></div>
            <div className="code-content">
              <div><i>01</i><span className="code-purple">const</span> <b>developer</b> = {"{"}</div>
              <div><i>02</i>&nbsp;&nbsp;name: <em>&quot;Javier&quot;</em>,</div>
              <div><i>03</i>&nbsp;&nbsp;focus: <em>&quot;Full Stack&quot;</em>,</div>
              <div><i>04</i>&nbsp;&nbsp;passion: <em>&quot;Building&quot;</em>,</div>
              <div><i>05</i>&nbsp;&nbsp;learning: <span className="code-purple">true</span></div>
              <div><i>06</i>{"}"};</div>
              <div className="code-cursor"><i>07</i><span /></div>
            </div>
            <div className="window-footer"><span><span className="status-dot" /> Disponible para oportunidades</span><span>UTF-8</span></div>
          </div>
          <div className="floating-chip chip-top"><Sparkles size={15} /> Ideas en código</div>
          <div className="floating-chip chip-bottom"><Code2 size={15} /> Siempre aprendiendo</div>
        </div>
        <a className="scroll-cue" href="#sobre-mi"><ArrowDown size={15} /> DESLIZA PARA EXPLORAR</a>
      </section>

      <section className="intro-strip">
        <div className="section-shell strip-inner">
          <span>DESARROLLO DE SOFTWARE</span><b>✳</b><span>APLICACIONES WEB</span><b>✳</b><span>RESOLUCIÓN DE PROBLEMAS</span><b>✳</b><span>APRENDIZAJE CONTINUO</span>
        </div>
      </section>

      <section className="section-shell about-section" id="sobre-mi">
        <div className="section-heading">
          <span className="section-kicker">01 / SOBRE MÍ</span>
          <h2>La tecnología es mi<br /><span>forma de crear.</span></h2>
        </div>
        <div className="about-content">
          <p className="about-lead">
            Me interesa transformar ideas y necesidades reales en herramientas digitales.
            Disfruto trabajar tanto en la interfaz como en la lógica que hace funcionar una aplicación.
          </p>
          <p className="muted-copy">
            Mi formación combina fundamentos de desarrollo de software con proyectos prácticos:
            desde plataformas de comercio electrónico y sistemas de gestión, hasta aplicaciones
            de escritorio y experimentos con inteligencia artificial. Busco seguir creciendo
            profesionalmente y aportar a un equipo de desarrollo.
          </p>
          <div className="about-facts">
            <div><GraduationCap size={19} /><span>Formación</span><strong>TSU + Ingeniería en curso</strong></div>
            <div><BriefcaseBusiness size={19} /><span>Interés profesional</span><strong>Estadía en desarrollo de software</strong></div>
          </div>
        </div>
      </section>

      <section className="projects-section" id="proyectos">
        <div className="section-shell">
          <div className="projects-heading">
            <div className="section-heading">
              <span className="section-kicker">02 / TRABAJO SELECCIONADO</span>
              <h2>Proyectos que<br /><span>hablan por mí.</span></h2>
            </div>
            <a className="text-link" href="https://github.com/XxprogunxX" target="_blank" rel="noreferrer">Ver GitHub completo <ArrowUpRight size={17} /></a>
          </div>
          <div className="project-grid">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className={`project-card ${project.className}`} key={project.number}>
                  <div className="project-topline"><span>{project.number} / 05</span><span>{project.category}</span></div>
                  <div className="project-icon"><Icon size={25} strokeWidth={1.7} /></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-links">
                    <a href={project.repo} target="_blank" rel="noreferrer"><Github size={16} /> Código <ArrowUpRight size={14} /></a>
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"> {project.demoLabel} <ArrowUpRight size={14} /></a>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell skills-section" id="habilidades">
        <div className="section-heading">
          <span className="section-kicker">03 / HABILIDADES</span>
          <h2>Herramientas para<br /><span>hacer que suceda.</span></h2>
        </div>
        <div className="skills-grid">
          {skills.map((group) => {
            const Icon = group.icon;
            return <div className="skill-card" key={group.title}>
              <div className="skill-title"><Icon size={19} /><h3>{group.title}</h3></div>
              <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </div>;
          })}
        </div>
        <p className="skills-note">Tecnologías utilizadas en proyectos académicos y personales. Mi stack evoluciona conforme aprendo y construyo.</p>
      </section>

      <section className="timeline-section" id="trayectoria">
        <div className="section-shell timeline-layout">
          <div className="section-heading">
            <span className="section-kicker">04 / TRAYECTORIA</span>
            <h2>Aprender haciendo.<br /><span>Crecer construyendo.</span></h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker"><GraduationCap size={18} /></div>
              <div><span className="timeline-date">FORMACIÓN ACADÉMICA</span><h3>Ingeniería en Desarrollo y Gestión de Software</h3><p>Universidad Tecnológica de Tehuacán</p><span className="timeline-status">En curso</span></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-marker"><GraduationCap size={18} /></div>
              <div><span className="timeline-date">FORMACIÓN ACADÉMICA</span><h3>Técnico Superior Universitario en Desarrollo de Software Multiplataforma</h3><p>Universidad Tecnológica de Tehuacán</p><span className="timeline-status">Concluido</span></div>
            </article>
            {experience.map((item) => <article className="timeline-item" key={item.company}>
              <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
              <div><span className="timeline-date">{item.period}</span><h3>{item.role}</h3><p>{item.company}</p><p className="timeline-description">{item.description}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="section-shell contact-inner">
          <span className="section-kicker">05 / SIGUIENTE PASO</span>
          <h2>¿Construimos algo<br /><span>interesante?</span></h2>
          <p>Estoy abierto a oportunidades de estadía profesional, colaboración y nuevos proyectos de software.</p>
          <a className="button button-primary contact-button" href="mailto:javierhdz754@gmail.com">Escríbeme <ArrowUpRight size={18} /></a>
          <div className="contact-details">
            <a href="mailto:javierhdz754@gmail.com"><Mail size={16} /> javierhdz754@gmail.com</a>
            <a href="https://github.com/XxprogunxX" target="_blank" rel="noreferrer"><Github size={16} /> github.com/XxprogunxX</a>
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <a className="brand" href="#inicio"><span className="brand-mark">JH</span><span>Javier Hernández<span className="brand-dot">.</span></span></a>
        <p>Diseñado y desarrollado con dedicación · 2026</p>
        <a href="#inicio" className="back-top">Volver arriba ↑</a>
      </footer>
    </main>
  );
}