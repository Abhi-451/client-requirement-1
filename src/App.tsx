import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  X, 
  Instagram, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Award, 
  Video, 
  Layers, 
  Palette, 
  Zap, 
  Star,
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Menu,
  Smartphone,
  Youtube
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl?: string;
  instagramId?: string; // Added for Instagram Reels
  type: 'video' | 'instagram'; // Distinguish source
}

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

// --- Data ---
// 🚀 HOW TO ADD YOUR OWN VIDEOS:
// Option A: Direct Video (Recommended for best experience)
// 1. Upload your MP4 to a host (Google Drive, Dropbox, or your own server)
// 2. Set 'type' to 'video' and 'videoUrl' to your direct link.
//
// Option B: Instagram Reel
// 1. Set 'type' to 'instagram' and 'instagramId' to your Reel ID.
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Urban Narrative",
    category: "Cinematic Storytelling",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-urban-fashion-model-in-the-city-at-night-34538-large.mp4",
    type: 'video'
  },
  {
    id: 2,
    title: "Future Tech Review",
    category: "Commercial Production",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    type: 'video'
  },
  {
    id: 3,
    title: "Coastal Escape",
    category: "Short-Form Content",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    instagramId: "YOUR_REEL_ID_HERE",
    type: 'instagram'
  },
  {
    id: 4,
    title: "Horological Masterpiece",
    category: "Brand Commercials",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    type: 'video'
  },
  {
    id: 5,
    title: "Alpine Descent",
    category: "Cinematic Storytelling",
    thumbnail: "https://images.unsplash.com/photo-1533628635777-112b2239b1c7?q=80&w=800&auto=format&fit=crop",
    instagramId: "YOUR_REEL_ID_HERE",
    type: 'instagram'
  },
  {
    id: 6,
    title: "Vogue Highlights",
    category: "Event Coverage",
    thumbnail: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    type: 'video'
  }
];

const SERVICES: Service[] = [
  {
    icon: <Youtube className="w-8 h-8 text-brand-purple" />,
    title: "YouTube Video Editing",
    description: "High-retention editing with dynamic pacing, sound design, and storytelling that keeps viewers engaged."
  },
  {
    icon: <Smartphone className="w-8 h-8 text-brand-blue" />,
    title: "Short Form Content",
    description: "Viral-ready Reels, TikToks, and Shorts optimized for mobile consumption and algorithmic success."
  },
  {
    icon: <Video className="w-8 h-8 text-brand-purple" />,
    title: "Cinematic Edits",
    description: "Professional film-style editing for travel, weddings, and brand films with a focus on emotion."
  },
  {
    icon: <Palette className="w-8 h-8 text-brand-blue" />,
    title: "Color Grading",
    description: "Advanced color correction and stylistic grading to give your footage a professional, consistent look."
  },
  {
    icon: <Layers className="w-8 h-8 text-brand-purple" />,
    title: "Motion Graphics",
    description: "Custom titles, transitions, and animations that add a layer of polish to your video content."
  },
  {
    icon: <Zap className="w-8 h-8 text-brand-blue" />,
    title: "Fast Turnaround",
    description: "Efficient workflow ensuring high-quality results delivered within your tight deadlines."
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Alex Rivera",
    role: "Tech YouTuber",
    avatar: "https://i.pravatar.cc/150?u=alex",
    rating: 5,
    text: "IR Edits transformed my YouTube content. The pacing, transitions, and storytelling were incredible. My retention rate went up by 40%!"
  },
  {
    name: "Sarah Chen",
    role: "Brand Manager",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    rating: 5,
    text: "The commercial they edited for our new product launch was breathtaking. They really understood our brand's cinematic vision."
  },
  {
    name: "Marcus Thorne",
    role: "Travel Vlogger",
    avatar: "https://i.pravatar.cc/150?u=marcus",
    rating: 5,
    text: "Professional, creative, and incredibly fast. The color grading alone made my raw footage look like a Hollywood production."
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'bg-black/90 backdrop-blur-xl py-6' : 'bg-transparent py-10'}`}>
      {/* Subtle top gradient for legibility when not scrolled */}
      {!isScrolled && <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent -z-10 pointer-events-none" />}
      
      <div className="max-w-[1600px] mx-auto px-12 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="w-8 h-8 border border-white/30 flex items-center justify-center transition-colors group-hover:border-brand-primary">
            <div className="w-4 h-4 bg-brand-primary" />
          </div>
          <span className="text-sm font-black tracking-[0.3em] text-white">IR EDITS</span>
        </div>
        
        <div className="hidden md:flex items-center gap-12">
          <div className="flex gap-10">
            {['Work', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 hover:text-white transition-all hover:tracking-[0.3em]"
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="w-[1px] h-4 bg-white/10 mx-2" />

          <button className="text-white/60 hover:text-white transition-colors">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <button className="md:hidden text-white/60 hover:text-white transition-colors">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 3 }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000&auto=format&fit=crop" 
            alt="Cinematic Background" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-6xl md:text-8xl lg:text-[12rem] font-light tracking-tighter text-white mb-20 leading-[0.85]">
            REFINING <br />
            <span className="italic font-serif">Visual</span> POETRY.
          </h1>
          
          <div className="flex flex-col items-center gap-12">
            <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent" />
            <a href="#portfolio" className="group flex flex-col items-center gap-4">
              <span className="text-[9px] font-bold uppercase tracking-[0.8em] text-white/20 group-hover:text-white transition-colors">View Portfolio</span>
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-primary transition-colors duration-500">
                <ArrowDown className="w-4 h-4 text-white" />
              </div>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Side Metadata */}
      <div className="absolute left-12 bottom-12 hidden lg:block">
        <div className="text-[8px] font-bold uppercase tracking-[0.6em] text-white/10 vertical-text">
          ESTABLISHED MMXXIV / LONDON / WORLDWIDE
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const tools = [
    "Adobe Premiere Pro", "After Effects", "DaVinci Resolve", 
    "Color Grading", "Motion Graphics", "Sound Design"
  ];

  return (
    <section id="about" className="py-24 px-6 bg-brand-muted relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="section-label">The Architect</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-slate-900">
            Precision in Every <span className="text-brand-primary">Frame</span>
          </h2>
          <p className="text-slate-600 leading-relaxed mb-10 text-lg">
            Dedicated to the pursuit of visual perfection. I bridge the gap between raw footage and <span className="text-slate-900 font-semibold">cinematic art</span>, ensuring every frame serves the core narrative with surgical precision.
          </p>
          
          <div className="grid grid-cols-2 gap-10 mb-12 text-left">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-brand-primary">
                <Award className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Excellence</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">Recognized for industry-leading post-production standards.</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-brand-primary">
                <Zap className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Efficiency</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">Optimized workflows for rapid, high-fidelity delivery.</p>
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold">Technical Arsenal</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {tools.map((tool) => (
                <span key={tool} className="px-5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:text-brand-primary hover:border-brand-primary/30 transition-all cursor-default">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'YouTube Editing', 'Instagram Reels', 'Cinematic Edits', 'Commercial Projects'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div>
            <span className="section-label">Showcase</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Selected Works</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  filter === cat 
                    ? 'bg-brand-primary text-white shadow-lg shadow-indigo-500/20' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden mb-5 bg-slate-100 border border-slate-100">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white text-brand-primary flex items-center justify-center shadow-xl">
                      <Play className="w-5 h-5 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="px-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-1 block">{project.category}</span>
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
                    <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-brand-primary transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ 
                type: "spring", 
                damping: 25, 
                stiffness: 300,
                opacity: { duration: 0.2 }
              }}
              className={`relative w-full ${
                selectedProject.type === 'instagram' 
                  ? 'max-w-[400px] aspect-[9/16]' 
                  : 'max-w-5xl aspect-video'
              } bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10`}
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-[110] w-10 h-10 bg-black/40 hover:bg-white text-white hover:text-black backdrop-blur-md rounded-full flex items-center justify-center transition-all duration-300 group"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 transition-transform group-hover:rotate-90" />
              </button>

              <div className="w-full h-full flex items-center justify-center bg-black">
                {selectedProject.type === 'instagram' ? (
                  <iframe
                    src={`https://www.instagram.com/p/${selectedProject.instagramId?.split('/')[0]?.split('?')[0]}/embed`}
                    className="w-full h-full border-0"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title={selectedProject.title}
                  />
                ) : (
                  <video 
                    controls 
                    autoPlay 
                    playsInline
                    poster={selectedProject.thumbnail}
                    className="w-full h-full object-contain"
                  >
                    <source src={selectedProject.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>

              {/* Project Info Overlay (Mobile Friendly) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-primary mb-1">{selectedProject.category}</p>
                <h3 className="text-white font-bold text-lg">{selectedProject.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 px-6 bg-brand-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="section-label">Capabilities</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">The Art of Refinement</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 card-hover group h-full flex flex-col"
            >
              <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                {React.cloneElement(service.icon as React.ReactElement, { className: 'w-6 h-6' })}
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">{service.description}</p>
              <div className="mt-auto pt-8">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 group-hover:text-brand-primary transition-colors">Premium Service</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="section-label">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Client Voices</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-10 rounded-2xl border border-slate-100 bg-brand-muted relative group hover:shadow-xl transition-all duration-500"
            >
              <MessageSquare className="absolute top-8 right-8 w-10 h-10 text-slate-200/50" />
              <div className="flex gap-1 mb-8">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-brand-primary text-brand-primary" />
                ))}
              </div>
              <p className="text-slate-600 italic mb-10 leading-relaxed text-lg">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-slate-200 object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-brand-muted relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="section-label">Contact</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-slate-900">Let's Create the Future</h2>
            <p className="text-slate-600 text-lg mb-12 leading-relaxed">
              Ready to elevate your visual narrative? Reach out to discuss your next project and discover how we can achieve <span className="text-slate-900 font-semibold">cinematic excellence</span> together.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Email Me</p>
                  <p className="text-lg font-bold text-slate-900">hello@iredits.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 shadow-sm">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">Instagram</p>
                  <p className="text-lg font-bold text-slate-900">@ir_edits_official</p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap gap-4">
              {['Fiverr', 'Upwork', 'WhatsApp'].map(platform => (
                <a key={platform} href="#" className="px-8 py-3 rounded-lg border border-slate-200 bg-white text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all">
                  {platform}
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white p-10 md:p-12 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-6 py-4 text-sm focus:outline-none focus:border-brand-primary/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-6 py-4 text-sm focus:outline-none focus:border-brand-primary/50 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-2">Project Details</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your vision..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-brand-primary/50 transition-all resize-none"
                ></textarea>
              </div>
              <button className="btn-primary w-full py-4 group flex items-center justify-center gap-3">
                Send Message
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 px-6 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-xl font-bold tracking-tight text-slate-900 uppercase">
          IR <span className="text-brand-primary">Edits</span>
        </div>
        
        <div className="flex gap-8 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
          <a href="#" className="hover:text-brand-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Cookies</a>
        </div>

        <div className="flex gap-4">
          {[Instagram, Youtube, Mail].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="text-center mt-16 text-[10px] uppercase tracking-widest text-slate-300 font-bold">
        © 2024 IR EDITS. Crafted with precision for cinematic excellence.
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
