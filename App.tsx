
import React, { useEffect, useState } from 'react';
import { 
  ArrowUpRight, 
  Linkedin, 
  Mail, 
  Github,
  ChevronRight,
  Brain,
  Code,
  Server,
  Database
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, PUBLICATIONS, VOLUNTEERING, TECH_STACK } from './constants';
import AIImage from './components/AIImage';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'projects', 'publications', 'tech', 'about'];
      const scrollPos = window.scrollY + 300;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-[100]" 
        style={{ scaleX }} 
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto"
        >
          <button 
            onClick={() => scrollTo('home')}
            className="text-xl font-bold tracking-tighter uppercase mix-blend-difference"
          >
            Moiz.
          </button>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto flex gap-8 text-[10px] md:text-xs font-medium uppercase tracking-[0.2em] mix-blend-difference"
        >
          {['experience', 'projects', 'tech', 'about'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`hover-underline-animation transition-opacity duration-500 ${activeSection === item ? 'opacity-100' : 'opacity-40'}`}
            >
              {item}
            </button>
          ))}
        </motion.div>
      </nav>

      <main className="max-w-[1440px] mx-auto px-6 md:px-24">
        
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col justify-center pt-20 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none -z-10" />
          
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl"
          >
            <h1 className="text-[12vw] md:text-[10rem] font-bold leading-[0.85] tracking-tighter uppercase mb-16 select-none">
              <span className="block">Moiz</span>
              <span className="block ml-[10vw]">Mookhtiar</span>
            </h1>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-xl md:text-3xl font-light text-zinc-400 max-w-2xl leading-tight"
              >
                {PERSONAL_INFO.role} & Innovator. Crafting the next generation of Deep Tech and Artificial Intelligence.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <button 
                  onClick={() => scrollTo('projects')}
                  className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] border border-zinc-800 rounded-full px-8 py-5 hover:bg-white hover:text-black transition-all duration-500"
                >
                  View Selected Work
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Selected Work (Experience) */}
        <section id="experience" className="py-32 md:py-52 border-t border-zinc-900">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row gap-12 mb-32">
            <div className="md:w-1/3">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600">01 / Career</span>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase">Evolution.</h2>
            </div>
          </motion.div>

          <div className="space-y-0">
            {EXPERIENCES.map((exp, index) => (
              <motion.div 
                key={exp.id} 
                {...fadeInUp}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group py-16 border-b border-zinc-900 grid md:grid-cols-12 gap-8 hover:bg-zinc-900/10 transition-colors px-6 -mx-6 rounded-2xl cursor-default"
              >
                <div className="md:col-span-3 text-zinc-500 text-sm font-bold uppercase tracking-widest">{exp.period}</div>
                <div className="md:col-span-4">
                  <h3 className="text-3xl md:text-4xl font-bold mb-2 group-hover:pl-4 transition-all duration-500">{exp.company}</h3>
                  <p className="text-zinc-500 uppercase text-xs tracking-[0.3em]">{exp.role}</p>
                </div>
                <div className="md:col-span-5 space-y-4">
                  {exp.points.map((pt, idx) => (
                    <p key={idx} className="text-zinc-400 leading-relaxed text-base">
                      {pt}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 md:py-52 border-t border-zinc-900">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row gap-12 mb-32">
            <div className="md:w-1/3">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600">02 / Projects</span>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase">Creations.</h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 md:gap-24">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={project.id} 
                {...fadeInUp}
                transition={{ delay: index * 0.2, duration: 1 }}
                className="group"
              >
                <div className="relative mb-10 overflow-hidden rounded-[2rem] bg-zinc-900">
                  <AIImage 
                    prompt={project.prompt} 
                    alt={project.title} 
                    className="aspect-[4/5] md:aspect-[16/11] grayscale-[0.4] hover:grayscale-0 transition-all duration-1000" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-12">
                     <span className="text-sm font-bold uppercase tracking-[0.4em] translate-y-4 group-hover:translate-y-0 transition-transform duration-500">View Details</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-4xl font-bold mb-4 tracking-tight">{project.title}</h3>
                    <div className="flex flex-wrap gap-3 mb-6">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="text-[10px] uppercase font-bold tracking-widest bg-zinc-900/50 border border-zinc-800 px-3 py-1.5 rounded-full text-zinc-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-14 h-14 border border-zinc-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 hover:rotate-45">
                      <ArrowUpRight size={20} />
                    </a>
                  )}
                </div>
                <p className="text-zinc-500 leading-relaxed max-w-lg text-lg">
                  {project.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Publications Section */}
        <section id="publications" className="py-32 md:py-52 border-t border-zinc-900">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row gap-12 mb-32">
            <div className="md:w-1/3">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600">03 / Research</span>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase">Insights.</h2>
            </div>
          </motion.div>

          <div className="space-y-32">
            {PUBLICATIONS.map((pub) => (
              <motion.div key={pub.id} {...fadeInUp} className="grid md:grid-cols-12 gap-16 items-center">
                <div className="md:col-span-5">
                  <AIImage 
                    prompt={pub.prompt} 
                    alt={pub.title} 
                    className="aspect-square rounded-[3rem] p-12 bg-zinc-900/30 border border-zinc-900"
                  />
                </div>
                <div className="md:col-span-7">
                  <div className="inline-flex items-center gap-4 px-4 py-2 bg-zinc-900 rounded-full mb-10 border border-zinc-800">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">{pub.journal}</span>
                    <span className="w-1.5 h-1.5 bg-zinc-700 rounded-full" />
                    <span className="text-[10px] text-zinc-500 font-bold">{pub.year}</span>
                  </div>
                  <h3 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1] tracking-tighter">
                    {pub.title}
                  </h3>
                  <p className="text-zinc-500 text-sm font-medium uppercase tracking-[0.2em] mb-8">
                    {pub.authors}
                  </p>
                  <p className="text-zinc-400 leading-relaxed text-xl font-light">
                    {pub.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="tech" className="py-32 md:py-52 border-t border-zinc-900">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row gap-12 mb-32">
            <div className="md:w-1/3">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600">04 / Stack</span>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase">Arsenal.</h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            <motion.div {...fadeInUp} className="space-y-8">
              <div className="flex items-center gap-3 text-zinc-500">
                <Brain size={20} />
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">AI / ML</h4>
              </div>
              <ul className="space-y-3">
                {TECH_STACK.ai_ml.map((tech, i) => (
                  <motion.li 
                    key={tech} 
                    initial={{ opacity: 0, x: -10 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    transition={{ delay: i * 0.05 }}
                    className="text-xl font-bold tracking-tight text-zinc-300 hover:text-white transition-colors cursor-default"
                  >
                    {tech}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeInUp} className="space-y-8">
              <div className="flex items-center gap-3 text-zinc-500">
                <Code size={20} />
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Front End</h4>
              </div>
              <ul className="space-y-3">
                {TECH_STACK.frontend.map((tech, i) => (
                  <motion.li 
                    key={tech} 
                    initial={{ opacity: 0, x: -10 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    transition={{ delay: i * 0.05 }}
                    className="text-xl font-bold tracking-tight text-zinc-300 hover:text-white transition-colors cursor-default"
                  >
                    {tech}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeInUp} className="space-y-8">
              <div className="flex items-center gap-3 text-zinc-500">
                <Server size={20} />
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Back End</h4>
              </div>
              <ul className="space-y-3">
                {TECH_STACK.backend.map((tech, i) => (
                  <motion.li 
                    key={tech} 
                    initial={{ opacity: 0, x: -10 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    transition={{ delay: i * 0.05 }}
                    className="text-xl font-bold tracking-tight text-zinc-300 hover:text-white transition-colors cursor-default"
                  >
                    {tech}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeInUp} className="space-y-8">
              <div className="flex items-center gap-3 text-zinc-500">
                <Database size={20} />
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">DBMS</h4>
              </div>
              <ul className="space-y-3">
                {TECH_STACK.dbms.map((tech, i) => (
                  <motion.li 
                    key={tech} 
                    initial={{ opacity: 0, x: -10 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    transition={{ delay: i * 0.05 }}
                    className="text-xl font-bold tracking-tight text-zinc-300 hover:text-white transition-colors cursor-default"
                  >
                    {tech}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* About & Education */}
        <section id="about" className="py-32 md:py-52 border-t border-zinc-900">
          <div className="grid md:grid-cols-2 gap-32">
            <motion.div {...fadeInUp}>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600 mb-12 block">05 / Origin</span>
              <p className="text-3xl md:text-5xl font-light leading-tight tracking-tight text-zinc-300">
                {PERSONAL_INFO.about}
              </p>
            </motion.div>
            
            <div className="space-y-24">
              <motion.div {...fadeInUp}>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600 mb-10 block">Education</span>
                <div className="border-l-4 border-white pl-8 py-2">
                  <p className="text-xs text-zinc-500 mb-4 font-black tracking-widest">{PERSONAL_INFO.education.period}</p>
                  <h4 className="text-3xl font-bold mb-4 tracking-tight">{PERSONAL_INFO.education.college}</h4>
                  <p className="text-xl text-zinc-400 font-light">{PERSONAL_INFO.education.degree}</p>
                  <p className="text-zinc-500 text-sm mt-4 leading-relaxed max-w-sm">{PERSONAL_INFO.education.field}</p>
                </div>
              </motion.div>

              <motion.div {...fadeInUp}>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-600 mb-10 block">Volunteering</span>
                {VOLUNTEERING.map((vol) => (
                  <div key={vol.id} className="border-l-4 border-zinc-900 pl-8 py-2">
                    <p className="text-xs text-zinc-500 mb-4 font-black tracking-widest uppercase">{vol.period}</p>
                    <h4 className="text-2xl font-bold mb-4 tracking-tight">{vol.organization}</h4>
                    <p className="text-zinc-400 leading-relaxed font-light">{vol.description}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer / Connect Section */}
        <footer className="py-32 md:py-52 border-t border-zinc-900">
          <motion.div {...fadeInUp} className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-24">
            <div className="flex-1">
              <h2 className="text-6xl md:text-[9vw] font-bold tracking-tighter mb-16 leading-[0.8] uppercase">
                Let's <br /> <span>Connect.</span>
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-8">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="group flex flex-col">
                   <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.3em] mb-2">Email</span>
                   <span className="text-2xl md:text-3xl font-bold hover:pl-4 transition-all duration-500 flex items-center gap-4">
                     {PERSONAL_INFO.email} <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                   </span>
                </a>
                
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col">
                   <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.3em] mb-2">LinkedIn</span>
                   <span className="text-2xl md:text-3xl font-bold hover:pl-4 transition-all duration-500 flex items-center gap-4">
                     moiz-mookhtiar <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                   </span>
                </a>

                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col">
                   <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.3em] mb-2">GitHub</span>
                   <span className="text-2xl md:text-3xl font-bold hover:pl-4 transition-all duration-500 flex items-center gap-4">
                     MoizMookhtiar <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                   </span>
                </a>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group w-40 h-40 md:w-60 md:h-60 border-2 border-zinc-900 rounded-full flex flex-col items-center justify-center hover:bg-white transition-all duration-700 hover:border-white"
            >
              <ArrowUpRight size={48} className="group-hover:text-black transform transition-transform group-hover:rotate-[-45deg] mb-2" />
              <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-black">Top</span>
            </motion.button>
          </motion.div>

          <div className="mt-40 pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between text-zinc-700 text-[10px] font-black uppercase tracking-[0.3em] gap-8">
            <p>© {new Date().getFullYear()} Moiz Mookhtiar. Powered by AI and Curiosity.</p>
            <div className="flex gap-8">
               <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
               <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;
