import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Instagram, Linkedin, Mail, Play, ExternalLink } from 'lucide-react';
import { ProjectDetail, CategoryData, ProjectCategory } from './types';
import { CATEGORIES } from './constants';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'UI设计', href: '#UI' },
    { label: '游戏设计', href: '#Game' },
    { label: '海报展陈', href: '#Poster' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-bg/90 backdrop-blur-md py-4 border-b border-divider' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-serif font-semibold italic tracking-tighter hover:opacity-70 transition-opacity">
          HUANG XIN<span className="text-xs align-top ml-1 text-brand-accent">®</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-12 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-muted hover:text-brand-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="px-6 py-2 bg-brand-ink text-brand-bg text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-brand-accent transition-all duration-300 transform hover:scale-105">
            GET IN TOUCH
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-brand-ink">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-bg border-b border-brand-ink/10 p-8 flex flex-col gap-6 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-serif italic border-b border-brand-ink/5 pb-2"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <header className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-brand-accent/3 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-brand-muted" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">Senior Visual Designer</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl leading-[0.85] mb-8 select-none font-serif italic font-semibold">
            Bridging <br/> <span className="text-brand-accent">Aesthetics.</span>
          </h1>
          
          <div className="max-w-md">
            <p className="text-sm leading-relaxed mb-8 text-brand-ink/80 font-normal">
              Hi, I'm <span className="text-brand-ink font-semibold italic">Huang Xin</span>. 
              Bridging aesthetic excellence with business logic. 以产品经理视角驱动设计的视觉创作者，深耕全链路视觉解决方案。
            </p>
            
            <div className="flex gap-4">
              <a href="#UI" className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border-b border-brand-ink pb-1">
                Overview <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex gap-4 items-center pl-8 ml-8 border-l border-divider">
                <Instagram size={18} className="cursor-pointer hover:text-brand-accent transition-colors" />
                <Linkedin size={18} className="cursor-pointer hover:text-brand-accent transition-colors" />
                <Mail size={18} className="cursor-pointer hover:text-brand-accent transition-colors" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative group"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-2xl relative shadow-2xl">
            <img 
              src="https://picsum.photos/seed/huangxin/1000/1250" 
              alt="Huang Xin Portfolio" 
              className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100" 
              referrerPolicy="no-referrer"
            />
            {/* Overlay Grid */}
            <div className="absolute inset-0 border-[40px] border-transparent p-4 flex flex-col justify-between pointer-events-none">
              <div className="self-end text-white text-[10px] uppercase tracking-widest font-display rotate-90 origin-right">
                Portfolio 2026©
              </div>
            </div>
          </div>
          
          {/* Accent Label */}
          <div className="absolute -bottom-6 -left-6 bg-brand-ink text-white p-6 rounded-xl shadow-xl hidden md:block">
            <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">CURRENT STATUS</p>
            <p className="text-sm font-medium">MASTER OF ART & DESIGN</p>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

function ProjectCard({ project, onClick }: { project: ProjectDetail; onClick: () => void; key?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -12 }}
      className="group cursor-pointer bg-white p-6 rounded-[40px] border border-brand-accent/10 shadow-sm hover:shadow-2xl transition-all duration-700"
      onClick={onClick}
    >
      <div className="aspect-[4/3] overflow-hidden rounded-[32px] bg-[#EAE3DC] mb-8 relative">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-brand-ink/90 text-white flex items-center justify-center backdrop-blur-sm transform scale-50 group-hover:scale-100 transition-all duration-500">
                <ArrowRight size={24} />
            </div>
        </div>
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000" 
          referrerPolicy="no-referrer"
        />
        {project.videoUrl && (
          <div className="absolute top-6 right-6 z-20">
            <div className="px-4 py-2 bg-brand-ink/40 backdrop-blur-md rounded-full text-[10px] text-white flex items-center gap-2 font-bold tracking-widest">
              <Play size={12} fill="currentColor" /> REEL
            </div>
          </div>
        )}
      </div>
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-3">
            {project.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[11px] uppercase tracking-[0.2em] text-[#8C7861] font-extrabold">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-brand-ink"></div>
            <div className="w-2 h-2 rounded-full bg-stone-200"></div>
            <div className="w-2 h-2 rounded-full bg-stone-200"></div>
          </div>
        </div>
        <h4 className="text-3xl font-serif font-semibold italic mb-2 group-hover:text-brand-accent transition-colors leading-tight">{project.title}</h4>
        <p className="text-sm text-brand-muted leading-relaxed line-clamp-2 font-light">{project.description}</p>
      </div>
    </motion.div>
  );
}

function CategorySection({ 
  category, 
  onProjectClick 
}: { 
  category: CategoryData; 
  onProjectClick: (p: ProjectDetail) => void;
  key?: string;
}) {
  return (
    <section id={category.type} className="py-32 border-t border-divider">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <div className="flex gap-3 mb-6">
            <div className="px-4 py-1 rounded-full border border-stone-300 text-[11px] font-extrabold uppercase tracking-widest">{category.type}</div>
            <div className="px-4 py-1 rounded-full bg-brand-muted/10 text-[11px] font-extrabold uppercase tracking-widest text-brand-muted">Limited Edition</div>
          </div>
          <h2 className="text-6xl md:text-8xl italic mb-8 font-serif font-semibold">{category.title}</h2>
          <p className="text-lg text-brand-muted leading-relaxed max-w-2xl font-light italic">
            {category.description}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {category.projects.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => onProjectClick(project)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectDetailView({ 
  project, 
  onClose 
}: { 
  project: ProjectDetail; 
  onClose: () => void;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-brand-bg flex justify-end overflow-hidden"
    >
      <div className="absolute inset-0 bg-brand-bg/50 backdrop-blur-3xl md:hidden" onClick={onClose} />
      
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full h-full bg-brand-bg shadow-2xl relative overflow-y-auto"
      >
        <button 
          onClick={onClose}
          className="fixed top-8 right-8 z-[110] w-12 h-12 bg-brand-ink text-white rounded-full flex items-center justify-center hover:bg-brand-accent transition-colors shadow-lg"
        >
          <X size={24} />
        </button>

        <div className="w-full aspect-video bg-black relative">
          {project.videoUrl ? (
            <video 
              src={project.videoUrl} 
              autoPlay 
              loop 
              muted 
              className="w-full h-full object-cover" 
            />
          ) : (
            <img src={project.imageUrl} className="w-full h-full object-cover opacity-50" alt="" referrerPolicy="no-referrer" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg to-transparent" />
        </div>

        <div className="px-8 md:pl-10 md:pr-24 py-12">
          <div className="flex gap-4 mb-6">
             {project.tags.map(tag => (
              <span key={tag} className="text-xs uppercase tracking-widest text-brand-accent border border-brand-accent/20 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          
          <h3 className="text-6xl md:text-8xl mb-4 leading-tight">{project.title}</h3>
          <p className="text-2xl font-serif italic text-brand-muted mb-12">{project.subtitle}</p>

          <div className="grid md:grid-cols-[2fr_1.2fr] gap-16 border-t border-brand-ink/5 pt-12">
            <div>
              <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-6">PROJECT DESCRIPTION</h5>
              <p className="text-xl leading-relaxed font-light text-brand-ink mb-12">
                {project.description}
              </p>
              
              <div className="grid grid-cols-2 gap-8 py-8 border-y border-brand-ink/5">
                 <div>
                    <h6 className="text-[10px] uppercase tracking-[0.2em] mb-2 opacity-50">DATE</h6>
                    <p className="text-sm">2025.08 - 2026.04</p>
                 </div>
                 <div>
                    <h6 className="text-[10px] uppercase tracking-[0.2em] mb-2 opacity-50">ROLE</h6>
                    <p className="text-sm">Lead Visual Designer</p>
                 </div>
              </div>
            </div>

            <div className="bg-brand-accent/5 p-8 rounded-2xl border border-brand-accent/10 h-fit">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-brand-ink flex items-center justify-center text-white text-xs">PM</div>
                <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold">PM PERSPECTIVE OPTIMIZATION</h5>
              </div>
              <p className="text-sm leading-relaxed italic text-brand-ink/80">
                "{project.pmInsights}"
              </p>
              <div className="mt-8 pt-8 border-t border-brand-accent/10">
                <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest group">
                  EXPLORE CASE STUDY <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {project.fullPmReport && (
            <div className="mt-20 grid md:grid-cols-3 gap-12 py-16 border-y border-brand-ink/5">
              <div className="space-y-4">
                <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-accent">DESIGN BACKGROUND</h5>
                <p className="text-sm leading-relaxed text-brand-muted">{project.fullPmReport.background}</p>
              </div>
              <div className="space-y-4">
                <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-accent">PRODUCT PURPOSE</h5>
                <p className="text-sm leading-relaxed text-brand-muted">{project.fullPmReport.purpose}</p>
              </div>
              <div className="space-y-4">
                <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-accent">SCENE POTENTIAL</h5>
                <p className="text-sm leading-relaxed text-brand-muted">{project.fullPmReport.potential}</p>
              </div>
            </div>
          )}

          {project.workflow && (
            <div className="mt-20">
              <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-12">AI ASSISTED WORKFLOW</h5>
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-0">
                {project.workflow.map((item, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-2 p-8 bg-white border-2 border-brand-accent/20 rounded-[32px] relative shadow-md hover:shadow-xl hover:border-brand-accent transition-all duration-300">
                      <span className="absolute -top-4 -left-4 w-10 h-10 bg-brand-ink text-white rounded-full flex items-center justify-center text-sm font-bold leading-none shadow-xl border-4 border-brand-bg">{item.step}</span>
                      <div className="mb-4 text-xs uppercase tracking-[0.2em] font-extrabold text-brand-ink bg-brand-accent/20 px-3 py-1.5 rounded-lg w-fit border border-brand-accent/30">{item.tool}</div>
                      <p className="text-sm leading-relaxed font-semibold text-brand-ink/90">{item.description}</p>
                    </div>
                    {idx < (project.workflow?.length || 0) - 1 && (
                      <div className="hidden md:flex items-center px-6">
                        <motion.div
                          animate={{ x: [0, 10, 0] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        >
                          <ArrowRight className="text-brand-accent" size={42} strokeWidth={2.5} />
                        </motion.div>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          <div className="mt-20">
             <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-accent mb-12">VISUAL DETAILS</h5>
             <div className={`grid ${project.galleryConfig?.aspectRatio === 'portrait' ? 'grid-cols-1' : 'grid-cols-1'} gap-12`}>
                {Array.from({ length: project.galleryConfig?.count || 4 }).map((_, idx) => (
                    <div key={idx} className="w-full">
                      <img 
                        src={`https://picsum.photos/seed/${project.id}-${idx}/${project.galleryConfig?.aspectRatio === 'portrait' ? '900/1600' : '1600/900'}`} 
                        className={`w-full ${project.galleryConfig?.aspectRatio === 'portrait' ? 'aspect-[9/16]' : 'aspect-video'} object-cover rounded-2xl shadow-xl border border-brand-ink/5`} 
                        alt="" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                ))}
             </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#2D2926] text-white overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-6xl md:text-8xl mb-12 leading-none italic font-serif">Let's create <br/> some <span className="text-brand-accent">Excellence.</span></h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted mb-3 font-bold">EMAIL</p>
                <a href="mailto:2948795172@qq.com" className="text-2xl font-serif italic hover:text-brand-accent transition-colors">2948795172@qq.com</a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted mb-3 font-bold">CONTACT</p>
                <a href="tel:15207660123" className="text-2xl font-serif italic hover:text-brand-accent transition-colors">+86 15207660123</a>
              </div>
            </div>
          </div>
          
          <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500">
            <p>© 2026 HUANG XIN — PORTFOLIO</p>
            <div className="flex gap-8">
              <span className="hover:text-white cursor-pointer transition-colors">INSTAGRAM</span>
              <span className="hover:text-white cursor-pointer transition-colors">BEHANCE</span>
              <span className="hover:text-white cursor-pointer transition-colors">LINKEDIN</span>
            </div>
          </div>
      </div>
    </section>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <div className="flex flex-col">
      <Navbar />
      <Hero />
      
      <main className="relative z-10 bg-brand-bg">
        {CATEGORIES.map((category) => (
          <CategorySection 
            key={category.type} 
            category={category} 
            onProjectClick={setSelectedProject}
          />
        ))}
      </main>

      <Contact />

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailView 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
