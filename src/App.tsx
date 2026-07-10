import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ShaderBackground from './components/ShaderBackground';
import TechOrbit from './components/TechOrbit';
import ProjectCard from './components/ProjectCard';
import HandshakeForm from './components/HandshakeForm';
import InteractiveTerminal from './components/InteractiveTerminal';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // Cycling words for typing effect
  const words = ['DEVELOPER', 'ARCHITECT', 'INTEGRATOR', 'OPTIMIZER'];
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect loop
  useEffect(() => {
    const currentWord = words[wordIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 80);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 150);
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word before deleting
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex]);

  // Track cursor coordinates for customized soft glowing dot trail
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      // Check if mouse is hovering over interactive elements
      const target = e.target as HTMLElement;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('.cursor-pointer')
      ) {
        setCursorHovered(true);
      } else {
        setCursorHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans select-none">
      {/* Interactive Cyberpunk Shader Background */}
      <ShaderBackground />

      {/* Customized Glow Cursor Follower (hidden on touch devices) */}
      <div
        className="hidden md:block fixed pointer-events-none z-50 rounded-full transition-transform duration-100 ease-out bg-primary/45 filter blur-[6px]"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          width: cursorHovered ? '48px' : '20px',
          height: cursorHovered ? '48px' : '20px',
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Top Header Navigation */}
      <header className="fixed top-0 w-full z-30 bg-surface/40 backdrop-blur-xl border-b border-white/5 shadow-[0_0_20px_rgba(0,210,255,0.05)]">
        <nav className="flex justify-between items-center px-6 md:px-12 max-w-7xl mx-auto h-20">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary-container text-2xl font-bold animate-pulse">
              terminal
            </span>
            <span className="font-headline text-xl font-extrabold tracking-tighter text-primary">
              ARCHITECT.EXE
            </span>
          </div>

          {/* Desktop nav menu */}
          <div className="hidden md:flex gap-8 items-center font-headline text-xs tracking-widest font-semibold text-on-surface-variant">
            <a href="#about" className="hover:text-primary transition-colors py-2 uppercase">Core_Identity</a>
            <a href="#tech" className="hover:text-primary transition-colors py-2 uppercase">Tech_Stack</a>
            <a href="#projects" className="hover:text-primary transition-colors py-2 uppercase">Deployments</a>
            <a
              href="#contact"
              className="bg-primary-container/10 border border-primary/30 px-6 py-2.5 rounded-full text-primary hover:bg-primary-container/20 transition-all font-bold uppercase"
            >
              Handshake
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary p-2 focus:outline-none"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </nav>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 bg-[#131318]/95 backdrop-blur-xl px-6 py-6 space-y-4 font-headline text-xs tracking-wider font-semibold"
            >
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-on-surface-variant hover:text-primary border-b border-white/5 uppercase"
              >
                Core_Identity
              </a>
              <a
                href="#tech"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-on-surface-variant hover:text-primary border-b border-white/5 uppercase"
              >
                Tech_Stack
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-on-surface-variant hover:text-primary border-b border-white/5 uppercase"
              >
                Deployments
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-center bg-primary-container/15 text-primary border border-primary/30 rounded-xl font-bold uppercase"
              >
                Handshake
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container */}
      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center overflow-hidden">
          <div className="space-y-8 max-w-4xl z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
              SYSTEM_INITIALIZED // VERSION 2.4.0
            </div>

            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl text-white font-extrabold tracking-tight leading-tight">
              FULL STACK <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-tertiary font-black">
                {typedText}
              </span>
              <span className="text-primary-container animate-pulse ml-1 font-normal">|</span>
            </h1>

            <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed bg-black/10 backdrop-blur-sm p-4 rounded-xl">
              Arquitecturas digitales de alto rendimiento. Fusionando precisión técnica con fluidez creativa para construir el futuro de la web.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 max-w-md mx-auto">
              <a
                href="#projects"
                className="flex-1 py-4 bg-primary-container text-on-primary-container font-extrabold rounded-xl neon-glow-primary hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 font-headline text-xs tracking-wider uppercase"
              >
                VER PROYECTOS
                <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
              </a>
              <a
                href="#contact"
                className="flex-1 py-4 border-2 border-primary-container text-primary-container font-extrabold rounded-xl hover:bg-primary-container/10 backdrop-blur-md hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 font-headline text-xs tracking-wider uppercase"
              >
                CONTACTO
              </a>
            </div>
          </div>

          <div className="absolute bottom-10 flex flex-col items-center gap-4 select-none">
            <span className="text-on-surface-variant font-headline text-[10px] tracking-widest uppercase">SCROLL_TO_EXPLORE</span>
            <div className="scroll-indicator" />
          </div>
        </section>

        {/* IDENTITY / ABOUT SECTION */}
        <section id="about" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Biography */}
            <div className="relative">
              <div className="glass-panel p-8 md:p-12 rounded-3xl relative z-10 border-l-4 border-l-primary shadow-2xl">
                <span className="text-[10px] font-headline text-primary font-bold tracking-widest block mb-2 uppercase">
                  CORE_BIOS_MANIFEST
                </span>
                <h2 className="font-headline text-3xl md:text-4xl text-white font-extrabold mb-6 leading-tight">
                  Sobre el Arquitecto
                </h2>
                <p className="font-sans text-on-surface-variant text-base leading-relaxed mb-8">
                  Especializado en el desarrollo de aplicaciones web escalables y robustas. Mi enfoque se centra en la limpieza del código, la inmutabilidad de estados y la optimización de la experiencia de usuario a través de tecnologías de vanguardia.
                </p>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/25 backdrop-blur-md">
                    <span className="material-symbols-outlined text-sm font-bold">verified</span>
                    <span className="font-headline text-[9px] font-bold tracking-wider uppercase">ALTA DISPONIBILIDAD</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/25 backdrop-blur-md">
                    <span className="material-symbols-outlined text-sm font-bold">speed</span>
                    <span className="font-headline text-[9px] font-bold tracking-wider uppercase">RENDIMIENTO CRÍTICO</span>
                  </div>
                </div>
              </div>

              {/* Decorative graphic tiles */}
              <div className="absolute -top-6 -right-6 w-32 h-32 glass-panel rounded-2xl -z-0 opacity-40 hidden md:block" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-10" />
            </div>

            {/* Bento Statistics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-primary-container/10 transition-all duration-300 border border-white/5">
                <span className="material-symbols-outlined text-4xl text-primary mb-3 group-hover:scale-110 transition-transform">
                  database
                </span>
                <span className="font-headline text-3xl font-extrabold text-white mb-1">50+</span>
                <span className="font-headline text-[9px] font-bold tracking-wider text-on-surface-variant uppercase">
                  DB SCHEMAS
                </span>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-primary-container/10 transition-all duration-300 border border-white/5 lg:mt-8">
                <span className="material-symbols-outlined text-4xl text-primary mb-3 group-hover:scale-110 transition-transform">
                  deployed_code
                </span>
                <span className="font-headline text-3xl font-extrabold text-white mb-1">120+</span>
                <span className="font-headline text-[9px] font-bold tracking-wider text-on-surface-variant uppercase">
                  DEPLOYMENTS
                </span>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-primary-container/10 transition-all duration-300 border border-white/5">
                <span className="material-symbols-outlined text-4xl text-primary mb-3 group-hover:scale-110 transition-transform">
                  timer
                </span>
                <span className="font-headline text-3xl font-extrabold text-white mb-1">5k+</span>
                <span className="font-headline text-[9px] font-bold tracking-wider text-on-surface-variant uppercase">
                  HOURS CODE
                </span>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-primary-container/10 transition-all duration-300 border border-white/5 lg:mt-8">
                <span className="material-symbols-outlined text-4xl text-primary mb-3 group-hover:scale-110 transition-transform">
                  auto_awesome
                </span>
                <span className="font-headline text-3xl font-extrabold text-white mb-1">99.9%</span>
                <span className="font-headline text-[9px] font-bold tracking-wider text-on-surface-variant uppercase">
                  UPTIME
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* TECH ECOSYSTEM SECTION */}
        <section id="tech" className="py-24 md:py-32 bg-surface-container-lowest/20 border-y border-white/5 relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-surface-container-lowest via-transparent to-primary/5 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="font-headline text-[10px] text-primary font-bold tracking-widest block mb-2 uppercase">
                ENGINEERING_ECOSYSTEM
              </span>
              <h2 className="font-headline text-3xl md:text-5xl text-white font-extrabold mb-4 leading-tight">
                Ecosistema Tecnológico
              </h2>
              <p className="font-sans text-on-surface-variant text-base">
                Núcleo robusto y herramientas periféricas para soluciones end-to-end de alta complejidad.
              </p>
            </div>

            {/* Interactive Tech Orbital / Grid rendering */}
            <TechOrbit />

          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="font-headline text-[10px] text-primary font-bold tracking-widest mb-2 block uppercase">
                PROYECTOS_RECIENTES
              </span>
              <h2 className="font-headline text-3xl md:text-5xl text-white font-extrabold leading-tight">
                Últimos Despliegues
              </h2>
            </div>
            <div className="text-on-surface-variant font-sans text-sm md:text-base max-w-md md:text-right">
              Selección de arquitecturas full-stack diseñadas para escalabilidad, rendimiento crítico y alto impacto visual.
            </div>
          </div>

          {/* Render Interactive Projects Grid list */}
          <ProjectCard />
        </section>

        {/* CONTACT / HANDSHAKE FORM SECTION */}
        <section id="contact" className="py-24 md:py-32 px-6 max-w-5xl mx-auto relative">
          <HandshakeForm />
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#0c0c10]/80 backdrop-blur-xl border-t border-white/5 relative z-15">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 py-10 max-w-7xl mx-auto">
          <div className="font-headline text-[10px] font-bold tracking-widest text-on-surface-variant mb-4 md:mb-0 uppercase">
            SYSTEM_ARCHITECT // {new Date().getFullYear()}
          </div>
          
          <div className="font-mono text-xs text-tertiary opacity-80 hover:opacity-100 transition-opacity uppercase">
            © {new Date().getFullYear()} BUILT WITH PRECISION & NEON
          </div>

          <div className="flex gap-6 mt-4 md:mt-0 font-mono text-xs text-on-surface-variant">
            <a href="#" className="hover:text-primary transition-colors">GITHUB</a>
            <a href="#" className="hover:text-primary transition-colors">LINKEDIN</a>
            <a href="#" className="hover:text-primary transition-colors">DOCS</a>
          </div>
        </div>
      </footer>

      {/* Cyberpunk Floating Terminal Assistant */}
      <InteractiveTerminal />

    </div>
  );
}
