import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { Instagram, Youtube, Facebook, ArrowUpRight, Play, Film, Award, Github, Mail, X, Star } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const SOCIAL_LINKS = [
  { name: 'IG', icon: <Instagram size={18} />, href: '#' },
  { name: 'FB', icon: <Facebook size={18} />, href: '#' },
  { name: 'YT', icon: <Youtube size={18} />, href: '#' },
  { name: 'BE', icon: <Github size={18} />, href: '#' },
];

const MAIN_PROJECTS = [
  {
    title: 'BlueVerse India',
    category: 'Brand Introduction',
    image: 'https://media.licdn.com/dms/image/C4D0BAQG7Zk_I_w_x_g/company-logo_200_200/0/1631313417349?e=2147483647&v=beta&t=H-W9i6n1yR0v9Q3QvF0Qv5Qv5Qv5Qv5Qv5Qv5Qv5Qv5',
    color: '#00F0FF',
    link: 'https://www.blueverseindia.com/',
    description: 'My very first project from a friend\'s referral! A brand introduction for BlueVerse India, a sustainable, technology-driven automated vehicle washing solutions company.',
    videoUrl: '/videos/blueverse.mov'
  },
  {
    title: 'Gathr.ai',
    category: 'Cloud Data Pipeline',
    image: '/images/gathr.png',
    color: '#FF3D00',
    link: '#',
    description: 'A cloud-native, no-code data pipeline and streaming analytics platform. Engineered complex data visualization narratives to explain Gathr\'s powerful ETL and real-time processing capabilities.',
    videoUrl: '/videos/gathr.mp4'
  },
  {
    title: 'Travel vlogs',
    category: 'Cinematic Travel Vlog',
    image: 'https://img.youtube.com/vi/qOzDd4z-3Ps/maxresdefault.jpg',
    color: '#FF5F1F',
    link: 'https://youtu.be/qOzDd4z-3Ps',
    description: 'An immersive cinematic journey through China, captured with high-energy editing and vibrant visual storytelling. Focused on cultural exploration and fast-paced travel narratives.',
    videoUrl: 'https://www.youtube.com/embed/qOzDd4z-3Ps'
  },
  {
    title: '$6000 App Strategy',
    category: 'Business & Tech',
    image: 'https://img.youtube.com/vi/eqdyD4j2yTs/maxresdefault.jpg',
    color: '#FFD700',
    link: 'https://youtu.be/eqdyD4j2yTs',
    description: 'A comprehensive breakdown of how I generated $6000 in revenue through mobile application development. Engineered for clarity with data-driven motion graphics and transparent storytelling.',
    videoUrl: 'https://www.youtube.com/embed/eqdyD4j2yTs'
  },
  {
    title: 'Taylor Bell',
    category: 'Business & Lifestyle',
    image: 'https://img.youtube.com/vi/SYkSAeWot7w/hqdefault.jpg',
    color: '#D4AF37',
    link: 'https://youtube.com/shorts/SYkSAeWot7w',
    description: 'Former consultant turned full-time creator sharing deep-dives on business, life in NYC, and travel adventures. Optimized for high-retention short-form storytelling.',
    videoUrl: 'https://www.youtube.com/embed/SYkSAeWot7w'
  },
  {
    title: 'Taylor Bell Stories',
    category: 'Short-form Narrative',
    image: 'https://img.youtube.com/vi/MtgQsjuFVNI/hqdefault.jpg',
    color: '#E5E7EB',
    link: 'https://youtube.com/shorts/MtgQsjuFVNI',
    description: 'High-impact business storytelling for Taylor Bell\'s NYC-based creator channel. Engineered for maximum retention and engagement.',
    videoUrl: 'https://www.youtube.com/embed/MtgQsjuFVNI'
  }
];

const SHORTS = [
  {
    title: 'Tech Insights',
    category: 'AlshiHacks (161k+)',
    image: 'https://img.youtube.com/vi/yVaytVnUYdk/maxresdefault.jpg',
    color: '#FF5F1F',
    link: 'https://youtube.com/shorts/yVaytVnUYdk',
    description: 'Short-form tech hacks for AlshiHacks, a channel with over 161k followers. Engineered for maximum retention and impact.',
    videoUrl: 'https://www.youtube.com/embed/yVaytVnUYdk'
  },
  {
    title: 'Growth Hacks',
    category: 'AlshiHacks (161k+)',
    image: 'https://img.youtube.com/vi/VENV5gXOQvU/maxresdefault.jpg',
    color: '#E31C25',
    link: 'https://youtube.com/shorts/VENV5gXOQvU',
    description: 'Dynamic editing for rapid-fire growth tips. Part of a successful short-form strategy for AlshiHacks.',
    videoUrl: 'https://www.youtube.com/embed/VENV5gXOQvU'
  }
];

const TESTIMONIALS = [
  {
    name: 'Aditya Iyengar',
    role: 'Educational Creator',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    content: "Working on complex geopolitical explainers requires a sharp eye for detail. The storytelling and pacing here is mastery—keeping the audience hooked through every layer of information.",
    rating: 5,
    color: '#FF5F1F'
  },
  {
    name: 'AlshiHacks',
    role: 'Tech Influencer',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
    content: "The retention on our shorts has skyrocketed since we started collaborating. A real pro at understanding short-form psychology and translating it into high-energy visuals.",
    rating: 5,
    color: '#E31C25'
  },
  {
    name: 'Mark Stevens',
    role: 'Lead, BlueVerse India',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    content: "This guy is really precise at what he does. I love the way we have so much control over the project while benefiting from his creative expertise. 4.9/5 stars for precision.",
    rating: 4.9,
    color: '#00F0FF'
  }
];

const YOUTUBE_CLIENTS = [
  {
    name: 'Taylor Bell',
    subscribers: '864K',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    color: '#D4AF37'
  },
  {
    name: 'AlshiHacks',
    subscribers: '161K',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
    color: '#E31C25'
  },
  {
    name: 'Jaxon Poulton',
    subscribers: '21.3K',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    color: '#00F0FF'
  },
  {
    name: 'Education Lab',
    subscribers: '1M+',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    color: '#FF5F1F'
  }
];

const MagneticLink = ({ children, href, onMouseEnter, onMouseLeave }: { children: React.ReactNode, href: string, onMouseEnter?: () => void, onMouseLeave?: () => void }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35;
    const y = (clientY - (top + height / 2)) * 0.35;
    setPosition({ x, y });
  };
  const handleMouseLeaveInner = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setPosition({ x: 0, y: 0 });
    onMouseLeave?.();
  };

  return (
    <motion.a
      href={href}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleMouseLeaveInner}
      onMouseMove={handleMouseMove}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-flex items-center gap-1 group relative py-1 px-2"
    >
      <span className="relative z-10 transition-colors duration-300 group-hover:text-white/70">{children}</span>
      <motion.span 
        initial={{ scale: 0 }}
        whileHover={{ scale: 1 }}
        className="absolute -inset-1 bg-white/10 rounded-lg -z-10"
      />
    </motion.a>
  );
};

const FEATURE_ITEMS = [
  {
    title: 'PRECISION',
    description: 'Frame-by-frame attention. Every cut is intentional.',
    icon: <Film className="text-white" size={24} />,
    color: 'bg-brand-orange'
  },
  {
    title: 'IMPACT',
    description: 'High-energy narratives. Rhythms that resonate.',
    icon: <Award className="text-white" size={24} />,
    color: 'bg-brand-red'
  },
  {
    title: 'VISION',
    description: 'Defining the aesthetic. Elevating footage into art.',
    icon: <Play className="text-white" size={24} />,
    color: 'border border-white/20'
  }
];

const Scene3D = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={isMobile ? 75 : 50} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FF5F1F" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#00F0FF" />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1, 100, 100]} position={isMobile ? [0, 0, 0] : [1.5, 0, 0]}>
            <MeshDistortMaterial
              color="#FF5F1F"
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0}
              metalness={1}
            />
          </Sphere>
        </Float>

        {!isMobile && (
          <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
            <mesh position={[-2, 1, -1]}>
              <octahedronGeometry args={[0.8, 0]} />
              <meshStandardMaterial color="#00F0FF" wireframe />
            </mesh>
          </Float>
        )}
      </Canvas>
    </div>
  );
};
const ProjectModal = ({ project, onClose }: { project: any, onClose: () => void }) => {
  if (!project) return null;

  // Formatting YouTube URLs for embedding
  const getEmbedUrl = (url: string) => {
    if (url.includes('shorts/')) {
      return url.replace('shorts/', 'embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'www.youtube.com/embed/');
    }
    return url;
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 pointer-events-auto"
    >
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-xl md:cursor-none"
      />
      
      <motion.div 
        layoutId={`project-${project.title}`}
        initial={{ scale: 0.9, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 50, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-4xl bg-white text-black rounded-3xl overflow-hidden shadow-2xl z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-black/5 hover:bg-black/10 transition-colors flex items-center justify-center text-black"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col h-full max-h-[90vh] overflow-y-auto">
          {/* Video / Top Area */}
          <div className="aspect-video w-full bg-black relative">
            {project.videoUrl ? (
              project.videoUrl.match(/\.(mp4|mov)$/i) ? (
                <video 
                  src={project.videoUrl}
                  className="w-full h-full object-contain bg-black"
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <iframe 
                  src={getEmbedUrl(project.videoUrl)}
                  className="w-full h-full border-none"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )
            ) : (
              <img src={project.image} className="w-full h-full object-cover opacity-60" alt={project.title} />
            )}
          </div>

          {/* Content Area */}
          <div className="p-8 md:p-12 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[0.4em] text-brand-orange uppercase mb-2">
                  {project.category}
                </p>
                <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight">
                  {project.title}
                </h2>
              </div>
              {project.link !== '#' && (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-black/40 hover:text-brand-orange transition-colors"
                >
                  VIEW ON YOUTUBE <ArrowUpRight size={16} />
                </a>
              )}
            </div>
            
            <div className="h-px w-full bg-black/5" />
            
            <p className="text-lg md:text-xl font-light leading-relaxed text-black/60 italic">
              {project.description}
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              {['Color Grading', 'Motion Graphics', 'Sound Design', 'Storytelling'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-black/5 rounded-full text-[10px] font-bold tracking-widest uppercase text-black/40 select-none">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
const MarqueeRail = ({ 
  items, 
  direction = 'left', 
  speed = 30,
  onMouseEnter,
  onMouseLeave 
}: { 
  items: any[], 
  direction?: 'left' | 'right', 
  speed?: number,
  onMouseEnter?: () => void,
  onMouseLeave?: () => void
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="flex whitespace-nowrap overflow-hidden py-4 md:py-8"
      onMouseEnter={() => {
        setIsHovered(true);
        onMouseEnter?.();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        onMouseLeave?.();
      }}
    >
      <motion.div 
        animate={{ 
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] 
        }}
        transition={{ 
          duration: isHovered ? speed * 3 : speed, // Slower on hover
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex gap-8 md:gap-16 pr-8 md:pr-16"
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex flex-col gap-4 md:gap-8 min-w-[300px] md:min-w-[450px] p-8 md:p-12 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm group select-none">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 ${item.color}`}>
              {item.icon}
            </div>
            <h3 className="text-2xl md:text-4xl font-display font-bold tracking-widest uppercase mb-2 group-hover:text-brand-orange transition-colors">{item.title}</h3>
            <p className="text-white/40 leading-relaxed text-sm md:text-base font-light">
              {item.description}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function App() {
  const [cursorVariant, setCursorVariant] = useState('default');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [navTheme, setNavTheme] = useState<'light' | 'dark'>('dark');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let currentSection = null;
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        // Check if section overlaps with the nav area (top 100px)
        if (rect.top <= 100 && rect.bottom >= 100) {
          currentSection = section;
        }
      });
      
      if (currentSection) {
        const isLight = (currentSection as HTMLElement).className.includes('bg-white') || (currentSection as HTMLElement).className.includes('bg-gray-50');
        setNavTheme(isLight ? 'light' : 'dark');
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [cursorX, cursorY]);

  const variants = {
    default: {
      height: 32,
      width: 32,
      x: "-50%",
      y: "-50%",
      backgroundColor: "rgba(255, 95, 31, 0.2)",
      borderWidth: "2px",
      borderColor: "rgba(255, 95, 31, 1)",
      borderStyle: "solid",
      boxShadow: "0 0 10px rgba(255, 95, 31, 0.3)",
    },
    hover: {
      height: 80,
      width: 80,
      x: "-50%",
      y: "-50%",
      backgroundColor: "rgba(255, 95, 31, 1)",
      borderWidth: "0px",
      borderColor: "rgba(255, 95, 31, 1)",
      borderStyle: "solid",
      boxShadow: "0 0 20px rgba(255, 95, 31, 0.6)",
      mixBlendMode: "difference" as const,
    }
  };

  const { scrollYProgress } = useScroll();
  const titleY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  return (
    <div 
      className="min-h-screen bg-black font-sans selection:bg-brand-orange text-white md:cursor-none"
      onMouseEnter={() => setCursorVariant('default')}
    >
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          className="rounded-full"
          variants={variants}
          animate={cursorVariant}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        />
      </motion.div>
      {/* Background Gradient */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-br from-brand-orange/20 to-transparent blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -8, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-brand-red/10 to-transparent blur-[120px]"
        />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 p-6 md:p-8 flex justify-between items-center backdrop-blur-md border-b transition-all duration-500 ${
        navTheme === 'light' 
          ? 'bg-white/50 border-black/10 text-black' 
          : 'bg-black/20 border-white/10 text-white'
      }`}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg font-display font-bold tracking-widest"
        >
          PVIS
        </motion.div>
        <div className="flex gap-6 md:gap-8">
          {['WORK', 'ABOUT', 'SAY HELLO'].map((item, i) => (
            <motion.a 
              key={item}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className={`text-[10px] font-bold tracking-[0.2em] transition-colors ${
                navTheme === 'light' 
                  ? 'text-black/60 hover:text-black' 
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] md:h-screen flex flex-col justify-start pt-28 md:pt-36 pb-12 md:pb-0 px-8 md:px-20 overflow-hidden">
        <Scene3D />
        <motion.div 
          style={{ y: titleY }}
          className="relative z-10"
        >
            <motion.h1 
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[16vw] sm:text-[18vw] md:text-[20vw] leading-[0.8] font-display font-extrabold text-white tracking-tighter"
            >
              PREETHAM<br />
              <span className="text-stroke">SOGIMATT</span>
            </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-12"
          >
            <div className="max-w-xs space-y-6">
              <p className="text-xs font-light text-white/60 leading-relaxed uppercase tracking-widest">
                Professional Video Editor & Motion Artist. Crafting high-fidelity visual narratives that define the digital age.
              </p>
              <div className="flex flex-wrap gap-4 md:gap-6 text-[10px] font-bold tracking-widest opacity-60">
                {SOCIAL_LINKS.map(link => (
                  <MagneticLink 
                    key={link.name} 
                    href={link.href}
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    {link.name}
                  </MagneticLink>
                ))}
              </div>
            </div>

            <div className="text-right">
              <p className="text-[10px] font-bold tracking-[0.3em] text-brand-orange uppercase mb-2">BASED IN INDIA</p>
              <p className="text-2xl md:text-3xl font-display font-light leading-snug">AVAILABLE FOR<br />PROJECTS 2026</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Profile Image (Side Profile vibe) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-[45vw] h-screen pointer-events-none -z-10 overflow-hidden"
        >
          <motion.img 
            animate={{ 
              y: [0, -15, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover grayscale mix-blend-lighten opacity-40 md:opacity-80"
            alt="Profile"
          />
          {/* Geometric lines for that tech-modern feel */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 capitalize">
             {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 0.2, scale: 1 }}
                  className="absolute border border-white"
                  style={{ 
                    width: `${300 + i * 80}px`, 
                    height: `${300 + i * 80}px`,
                    transform: `rotate(${i * 15}deg)` 
                  }}
                  transition={{ duration: 2, delay: i * 0.2 }}
                />
              ))}
          </div>
        </motion.div>
      </section>

      

      {/* Trusted By Section */}
      <section className="pt-20 pb-12 bg-white border-b border-black/5 overflow-hidden">
        <div className="px-8 md:px-20 mb-10">
          <p className="text-[10px] font-bold tracking-[0.4em] text-brand-orange uppercase">TRUSTED BY CONTENT GIANTS</p>
        </div>
        
        <div className="flex whitespace-nowrap">
          <motion.div 
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 md:gap-20 items-center pr-12 md:pr-20"
          >
            {[...YOUTUBE_CLIENTS, ...YOUTUBE_CLIENTS].map((client, i) => (
              <div key={i} className="flex items-center gap-6 group cursor-default">
                <div className="relative">
                  <div 
                    className="absolute inset-0 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity" 
                    style={{ backgroundColor: client.color }}
                  />
                  <img 
                    src={client.avatar} 
                    alt={client.name} 
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-white grayscale group-hover:grayscale-0 transition-all duration-500 relative z-10" 
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-xl md:text-2xl font-display font-bold text-black tracking-tight">{client.name}</h3>
                  <div className="flex items-center gap-2">
                    <Youtube size={14} className="text-red-600" />
                    <span className="text-xs font-bold tracking-widest text-black/40">{client.subscribers} SUBSCRIBERS</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="work" className="pt-8 md:pt-16 pb-12 md:pb-20 px-8 md:px-20 bg-white text-black">
        <div className="mb-12 md:mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-12">
          <div className="flex-1">
            <p className="text-[10px] font-bold tracking-[0.4em] text-brand-orange uppercase mb-4 md:mb-6">SELECTED WORKS</p>
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-display font-bold tracking-tighter leading-[0.85]">CRAFTING<br />MOMENTS.</h2>
          </div>
          <div className="max-w-xs text-xs font-medium text-black/40 leading-relaxed uppercase tracking-wider text-left md:text-right">
            Visual storytelling through precise editing, dynamic motion graphics, and professional color grading.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-20">
          {MAIN_PROJECTS.map((project, idx) => (
            <motion.div 
              key={project.title}
              layoutId={`project-${project.title}`}
              onClick={() => setSelectedProject(project)}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (idx % 2) * 0.2 }}
              className="group block cursor-pointer"
            >
              <div className="overflow-hidden aspect-video relative rounded-sm bg-gray-100">
                <motion.img 
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  src={project.image} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                  alt={project.title}
                />
                <motion.div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                  <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-700 ease-[0.16,1,0.3,1]">
                    <Play className="text-black ml-1 scale-125" fill="currentColor" />
                  </div>
                </motion.div>
                {/* Accent Color Band */}
                <motion.div 
                  initial={{ height: 0 }}
                  whileHover={{ height: '4px' }}
                  className="absolute bottom-0 left-0 w-full z-10"
                  style={{ backgroundColor: project.color }}
                />
              </div>
              <div className="mt-8 flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-brand-orange mb-2 uppercase">{project.category}</p>
                  <h3 className="text-3xl font-display font-medium tracking-tight group-hover:text-brand-orange transition-colors">{project.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Shorts Scrolling Section */}
      <section className="pt-12 md:pt-20 pb-24 bg-white text-black overflow-hidden">
        <div className="px-8 md:px-20 mb-12">
          <p className="text-[10px] font-bold tracking-[0.4em] text-brand-orange uppercase mb-4">REELS & SHORTS</p>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter leading-none">ELEVATING<br />STANDARDS.</h2>
        </div>
        
        <div 
          className="flex whitespace-nowrap overflow-hidden"
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
        >
          <motion.div 
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 md:gap-12 pr-6 md:pr-12 py-10"
          >
            {[...SHORTS, ...SHORTS, ...SHORTS, ...SHORTS].map((short, i) => (
              <motion.div 
                key={i} 
                layoutId={selectedProject?.title === short.title && selectedProject?.category === short.category ? `project-${short.title}` : `project-${short.title}-${i}`}
                onClick={() => setSelectedProject(short)}
                whileHover={{ 
                  rotateY: 15, 
                  rotateX: -10, 
                  scale: 1.05,
                  z: 50,
                  boxShadow: `0 20px 40px -10px ${short.color}44`
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative group w-[220px] md:w-[320px] aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100 block cursor-pointer perspective-1000"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ 
                    background: `radial-gradient(circle at center, ${short.color}33 0%, transparent 70%)`,
                    filter: 'blur(40px)'
                  }}
                />
                <motion.img 
                  src={short.image} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt={short.title}
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-[10px] font-bold tracking-widest mb-1 uppercase" style={{ color: short.color }}>{short.category}</p>
                  <p className="text-lg font-display font-bold uppercase">{short.title}</p>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white">
                  <Play size={16} fill="white" className="ml-0.5" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-40 bg-gray-50 text-black">
        <div className="px-8 md:px-20 mb-16 md:mb-24">
          <p className="text-[10px] font-bold tracking-[0.4em] text-brand-orange uppercase mb-4">CLIENT ECHOES</p>
          <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tighter leading-none uppercase">WHAT CLIENTS<br />SAY ABOUT ME.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 md:px-20">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 md:p-12 bg-white rounded-3xl border border-black/5 hover:shadow-2xl transition-all duration-500 group relative"
            >
              <div 
                className="absolute top-0 right-0 w-24 h-24 opacity-5 pointer-events-none" 
                style={{ 
                  background: `radial-gradient(circle at top right, ${testimonial.color} 0%, transparent 70%)` 
                }}
              />
              
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < testimonial.rating ? '#FF5F1F' : 'transparent'} 
                    className={i < testimonial.rating ? 'text-transparent' : 'text-black/10'} 
                    style={{ color: i < testimonial.rating ? '#FF5F1F' : undefined }}
                  />
                ))}
              </div>

              <p className="text-xl md:text-2xl font-light leading-relaxed mb-10 text-black/80 italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-black/5">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-widest uppercase">{testimonial.name}</h4>
                  <p className="text-[10px] font-bold tracking-widest text-black/40 uppercase">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 px-8 md:px-20 bg-black text-white relative flex flex-col md:flex-row items-center gap-12 md:gap-24 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] rounded-full bg-brand-orange/5 blur-[120px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full md:w-1/2 relative z-10"
        >
          <div className="aspect-[4/5] md:aspect-square overflow-hidden rounded-2xl md:rounded-3xl border border-white/10 relative group">
            <motion.div 
              className="absolute inset-0 bg-brand-orange mix-blend-color opacity-20 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none"
            />
            <img src="/images/me.png" alt="Preetham" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="w-full md:w-1/2 space-y-8 relative z-10"
        >
          <div>
            <p className="text-[10px] font-bold tracking-[0.4em] text-brand-orange uppercase mb-4">BEHIND THE SCREEN</p>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter leading-none">MEET<br />PREETHAM.</h2>
          </div>
          
          <div className="space-y-6 text-white/60 font-light text-lg md:text-xl leading-relaxed">
            <p>
              Meet Preetham, a video editor from Karnataka who’s balancing 11th grade and video editing like a pro.
            </p>
            <p>
              Between school and timelines, he enjoys turning ideas into clean, engaging visuals and is always working on improving his skills.
            </p>
            <p className="text-white font-medium italic text-xl md:text-2xl pt-4 border-l-2 border-brand-orange pl-6">
              "Basically, homework by day… edits by night."
            </p>
          </div>
        </motion.div>
      </section>

      <section className="py-24 md:py-40 bg-black text-white relative overflow-hidden">
         {/* Decorative numbers */}
         <div className="absolute -left-10 top-20 text-[20vw] font-display font-extrabold text-white/5 pointer-events-none select-none">01</div>
         <div className="absolute -right-10 bottom-20 text-[20vw] font-display font-extrabold text-white/5 pointer-events-none select-none">02</div>

        <div className="mb-20 px-8 md:px-20 relative z-10">
          <p className="text-[10px] font-bold tracking-[0.4em] text-brand-orange uppercase mb-4">THE EDGE</p>
          <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter leading-[0.85]">ELEVATING<br /><span className="text-stroke">STANDARDS.</span></h2>
        </div>

        <div className="relative z-10 space-y-4 md:space-y-8">
          <MarqueeRail 
            items={FEATURE_ITEMS} 
            direction="left" 
            speed={40}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          />
          <MarqueeRail 
            items={[...FEATURE_ITEMS].reverse()} 
            direction="right" 
            speed={50}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          />
        </div>
      </section>

      {/* Contact Section */}
      <footer id="say-hello" className="py-24 md:py-40 px-8 md:px-20 bg-white text-black overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start gap-20">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-5xl sm:text-7xl md:text-[10vw] font-display font-extrabold tracking-tighter leading-[0.85] md:leading-[0.8]">
                LET'S<br />BUILD<br /><span className="text-gray-200">SOMETHING.</span>
              </h2>
              <div className="flex flex-col sm:flex-row gap-6">
                 <a 
                  href="PreethamSogimatt@outlook.com" 
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="px-10 py-5 bg-black text-white rounded-full font-bold tracking-widest text-xs hover:bg-brand-orange transition-colors text-center"
                >
                  START A PROJECT
                </a>
                <div className="flex items-center justify-center sm:justify-start gap-4 text-xs font-bold tracking-widest opacity-40">
                  <Mail size={16} />
                  PreethamSogimatt@outlook.com
                </div>
              </div>
            </motion.div>
          </div>

          
        </div>

        <div className="mt-40 pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-black/30 tracking-[0.3em] uppercase">
          <p>© 2025 PREETHAM — POST PRODUCTION LABORATORY</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-black">PRIVACY</a>
            <a href="#" className="hover:text-black">TERMS</a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
