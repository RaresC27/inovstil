"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { 
  HardHat, ThermometerSun, PaintRoller, Droplets, 
  ChevronRight, Phone, Mail, MapPin, Menu, X, ArrowRight, Calendar, ArrowUp,
  CheckCircle2, Star, Quote, Zap
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion"; // Am adăugat Framer Motion

import { sendWhatsAppMessage } from "./utils/whatsapp";

// Variantă de animație pentru secțiuni
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [offerPhone, setOfferPhone] = useState("");
  const [contactData, setContactData] = useState({ name: "", email: "", message: "" });

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, position)));
  };

  const blogPosts = [
    {
      id: 1,
      date: "15 Oct 2023",
      author: "Ing. Pop Adrian",
      title: "Importanța Termoizolației în 2024",
      excerpt: "Descoperă cum noile standarde nZEB influențează costurile de construcție și eficiența pe termen lung a locuinței tale.",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800"
    },
    {
      id: 2,
      date: "02 Nov 2023",
      author: "Arh. Maria Dan",
      title: "Design Minimalist vs. Durabilitate",
      excerpt: "Echilibrul perfect între estetica modernă și materialele rezistente la intemperii specifice zonei Maramureșului.",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#a10a0a] overflow-x-hidden font-sans italic-none">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full z-[100] px-4 py-4 top-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between bg-black/60 backdrop-blur-2xl border border-white/10 p-4 rounded-2xl md:rounded-3xl shadow-2xl relative z-[110]">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={scrollToTop}>
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-red-900/10">
              <Image 
              src="/logo-inovstil.svg"
              width={200}
              height={200}
                alt="Inovstil Logo" 
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tighter uppercase leading-none">
                Inovstil <span className="text-[#a10a0a]">Construct</span>
              </span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] uppercase text-gray-400">
            <a href="#services" className="hover:text-white transition-colors uppercase">Tehnologii</a>
            <a href="#projects" className="hover:text-white transition-colors uppercase">Portofoliu</a>
            <a href="#blog" className="hover:text-white transition-colors uppercase">Blog</a>
            <a href="#contact" className="hover:text-white transition-colors uppercase">Contact</a>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsOfferModalOpen(true)}
              className="hidden sm:block bg-[#a10a0a] hover:bg-white hover:text-black text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all uppercase tracking-widest"
            >
              CERE OFERTĂ
            </button>
            <button 
              onClick={toggleMenu} 
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-xl transition-colors relative z-[120]"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <div className={`fixed inset-0 bg-black/98 backdrop-blur-2xl z-[105] lg:hidden transition-all duration-500 flex flex-col items-center justify-center gap-8 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
            <a href="#services" onClick={toggleMenu} className="text-3xl font-black uppercase italic tracking-tighter hover:text-[#a10a0a]">Tehnologii</a>
            <a href="#projects" onClick={toggleMenu} className="text-3xl font-black uppercase italic tracking-tighter hover:text-[#a10a0a]">Portofoliu</a>
            <a href="#blog" onClick={toggleMenu} className="text-3xl font-black uppercase italic tracking-tighter hover:text-[#a10a0a]">Blog</a>
            <a href="#contact" onClick={toggleMenu} className="text-3xl font-black uppercase italic tracking-tighter hover:text-[#a10a0a]">Contact</a>
            <button onClick={() => { toggleMenu(); setIsOfferModalOpen(true); }} className="mt-4 bg-[#a10a0a] text-white px-10 py-4 rounded-full text-sm font-black tracking-[0.2em]">CERE OFERTĂ</button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[100vh] flex items-center pt-32 pb-20 px-4 text-left">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-center lg:text-left space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-red-500/20 bg-red-500/5 text-[#a10a0a] text-[10px] font-bold tracking-[0.2em]">
              <span className="flex h-2 w-2 rounded-full bg-[#a10a0a] animate-pulse"></span> LIDERI ÎN CONSTRUCȚII MODERNE
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tighter uppercase text-white">CONSTRUIM <br /> <span className="italic text-gray-500 text-6xl md:text-8xl uppercase">VIITORUL</span></h1>
            <p className="text-gray-400 text-base md:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">De la structuri industriale complexe până la finisaje de lux, Inovstil Construct combină ingineria de precizie cu estetica modernă.</p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <button 
                onClick={() => setIsOfferModalOpen(true)}
                className="w-full sm:w-auto bg-[#a10a0a] px-8 py-5 rounded-2xl font-black text-sm tracking-widest flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl shadow-red-900/20 uppercase text-white"
              >
                PORNEȘTE PROIECTUL <ChevronRight size={20} />
              </button>
              
              <div className="flex items-center gap-4 px-6 py-4 border border-white/5 bg-white/5 rounded-2xl w-full sm:w-auto justify-center">
                <span className="text-4xl font-black text-[#a10a0a] italic">10+</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-tight text-left">Ani de<br/>Experiență</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative group lg:px-0 flex justify-center items-center"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#a10a0a] to-orange-600 rounded-[3rem] blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative aspect-[4/5] w-full max-w-[500px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl transition-transform duration-700 hover:-rotate-2 hover:scale-[1.02]">
              <Image src="https://i.ibb.co/xtC0xCZt/Inovstil-parteneriat-Genezio-Palas.jpg" alt="Inovstil Hero" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20 opacity-60"></div>
              <div className="absolute bottom-10 left-10 text-left">
                <span className="text-[#a10a0a] font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">Parteneriat Strategic</span>
                <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter leading-tight text-white">Genezio Palas</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <motion.section 
        {...fadeInUp}
        id="services" className="py-24 bg-white/[0.02] border-y border-white/5 px-4 text-left"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 space-y-4">
            <h2 className="text-[#a10a0a] font-black text-sm tracking-[0.4em] uppercase">Expertiză Tehnică</h2>
            <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">Soluții Premium.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <HardHat size={32} />, title: "CONSTRUCȚII GENERALE", desc: "Executăm structuri de rezistență complexe, respectând cele mai stricte normative de siguranță." },
              { icon: <ThermometerSun size={32} />, title: "TERMOIZOLAȚII A+", desc: "Implementăm sisteme complete de izolare folosind vată bazaltică sau polistiren grafitat." },
              { icon: <PaintRoller size={32} />, title: "FINISAJE DE LUX", desc: "Transformăm spațiile prin tehnici moderne de tencuieli decorative și compartimentări inteligente." },
              { icon: <Droplets size={32} />, title: "INSTALAȚII SMART", desc: "Proiectăm și instalăm rețele electrice, sanitare și termice automatizate." },
            ].map((item, i) => (
              <div key={i} className="group p-8 md:p-10 bg-white/5 border border-white/5 hover:border-red-900/50 rounded-[2rem] transition-all duration-500 hover:-translate-y-1">
                <div className="text-[#a10a0a] mb-8 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-black mb-4 tracking-tighter uppercase leading-tight">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* --- SLIDER INTERACTIV --- */}
      <motion.section {...fadeInUp} className="py-24 px-4 bg-black overflow-hidden text-center">
        <div className="max-w-5xl mx-auto space-y-12">
          <h2 className="text-[#a10a0a] font-black text-sm tracking-[0.4em] uppercase">Evoluție</h2>
          <p className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic leading-none">Viziune vs Realitate.</p>
          <div ref={sliderContainerRef} className="relative h-[450px] md:h-[650px] w-full rounded-[3rem] overflow-hidden cursor-ew-resize border border-white/10 shadow-2xl group" onMouseMove={handleMove} onTouchMove={handleMove}>
            <Image src="https://i.ibb.co/HL4nFfR3/Inovstil-slider-executie-2.png" alt="Execuție" fill className="object-cover" />
            <div className="absolute top-6 right-6 z-30 bg-[#a10a0a] text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">EXECUTAT</div>
            <div className="absolute inset-0 w-full h-full overflow-hidden z-10" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
              <Image src="https://i.ibb.co/3X5xfM8/Inovstil-slider-executie.png" alt="Proiect" fill className="object-cover" />
              <div className="absolute top-6 left-6 bg-white text-black px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">PROIECT</div>
            </div>
            <div className="absolute top-0 bottom-0 w-1 bg-white z-20 shadow-[0_0_20px_rgba(255,255,255,0.5)]" style={{ left: `${sliderPos}%` }}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-black shadow-2xl font-black ring-8 ring-black/10">↔</div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* --- PROJECTS --- */}
      <motion.section {...fadeInUp} id="projects" className="py-24 px-4 max-w-7xl mx-auto text-left">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-[#a10a0a] font-black text-sm tracking-[0.4em] uppercase">Portofoliu</h2>
          <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Execuții <span className="text-[#a10a0a]">Recente</span>.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="relative h-[400px] md:h-[500px] lg:col-span-2 lg:row-span-2 rounded-[2.5rem] overflow-hidden group border border-white/10 shadow-2xl">
            <Image src="https://i.ibb.co/xtC0xCZt/Inovstil-parteneriat-Genezio-Palas.jpg" alt="Genezio Palas" fill className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end text-white">
              <span className="text-[#a10a0a] font-black text-xs uppercase mb-2 tracking-widest">Parteneriat Strategic</span>
              <h4 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter leading-tight">Genezio Palas - Sala de evenimente</h4>
            </div>
          </div>
          <div className="relative h-[300px] md:h-[500px] lg:h-full rounded-[2.5rem] overflow-hidden group border border-white/10 shadow-xl">
            <Image src="https://i.ibb.co/CKtQzGq1/Inovstil-Fatada-bloc.jpg" alt="Fatada bloc" fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end text-white">
              <h4 className="text-xl font-black uppercase tracking-tighter uppercase leading-none">Fațadă Bloc</h4>
            </div>
          </div>
          <div className="relative h-[300px] md:h-[240px] rounded-[2.5rem] overflow-hidden group border border-white/10 shadow-xl text-white">
            <Image src="https://i.ibb.co/cSnPCx1L/Inovstil-Finisaje-Interioare.jpg" alt="Finisaje" fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
              <h4 className="text-xl font-black uppercase tracking-tighter uppercase leading-none">Finisaje Interioare</h4>
            </div>
          </div>
          
          <Link href="/portofoliu" className="relative h-[300px] md:h-[240px] rounded-[2.5rem] overflow-hidden border-2 border-dashed border-white/10 group hover:border-[#a10a0a]/50 hover:bg-white/5 transition-all duration-500 cursor-pointer flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#a10a0a]/10 flex items-center justify-center text-[#a10a0a] group-hover:bg-[#a10a0a] group-hover:text-white transition-all">
                <ArrowRight size={32} />
              </div>
              <h4 className="text-xl font-black uppercase tracking-tighter">Vezi tot Portofoliul</h4>
          </Link>
        </div>
      </motion.section>

      {/* --- PROCES DE LUCRU & DE CE NOI --- */}
      <motion.section {...fadeInUp} className="py-24 px-4 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-[#a10a0a] font-black text-sm tracking-[0.4em] uppercase">Metodologie</h2>
                <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none italic uppercase">Proces <br/><span className="text-gray-500">Riguros.</span></p>
              </div>
              
              <div className="grid gap-8">
                {[
                  { n: "01", t: "CONSULTANȚĂ & MASURĂTORI", d: "Evaluăm terenul sau structura existentă pentru a oferi soluții tehnice corecte." },
                  { n: "02", t: "OFERTARE TRANSPARENTĂ", d: "Primești un deviz detaliat, fără costuri ascunse sau surprize pe parcurs." },
                  { n: "03", t: "EXECUȚIE DE PRECIZIE", d: "Echipele noastre lucrează sub supraveghere tehnică strictă pentru rezultate A+." },
                  { n: "04", t: "PREDARE & GARANȚIE", d: "Finalizăm proiectul la cheie și oferim garanție scrisă pentru orice lucrare." }
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <span className="text-3xl font-black text-[#a10a0a]/30 group-hover:text-[#a10a0a] transition-colors duration-500">{step.n}</span>
                    <div className="space-y-1">
                      <h4 className="text-lg font-black uppercase tracking-tighter">{step.t}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed max-w-sm">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 p-10 md:p-16 rounded-[3rem] border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap size={120} className="text-[#a10a0a]" />
              </div>
              <h3 className="text-[#a10a0a] font-black text-sm tracking-[0.4em] uppercase mb-8">Diferențiatori</h3>
              <div className="space-y-8 relative z-10">
                {[
                  { t: "EXPERIENȚĂ DOVEDITĂ", d: "Peste 10 ani în proiecte industriale și rezidențiale complexe." },
                  { t: "ECHIPAMENTE PROPRII", d: "Nu depindem de subantreprenori, avem logistica necesară proprie." },
                  { t: "CALITATE MARAMUREȘEANĂ", d: "Păstrăm standardul de seriozitate specific zonei noastre." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="text-[#a10a0a] shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-black uppercase tracking-tight text-white">{item.t}</h4>
                      <p className="text-gray-500 text-sm">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* --- TESTIMONIALE --- */}
      <motion.section {...fadeInUp} className="py-24 px-4 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-[#a10a0a] font-black text-sm tracking-[0.4em] uppercase">Feedback</h2>
            <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic uppercase">Ce spun <span className="text-gray-500 text-3xl md:text-5xl italic uppercase">Partenerii.</span></p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { 
                text: "Colaborarea cu Inovstil Construct pentru sala Genezio Palas a fost exemplară. Atenția la detalii și respectarea termenelor au fost cruciale pentru noi.",
                author: "Management Genezio",
                role: "Proprietar Business"
              },
              { 
                text: "Am apelat la ei pentru termoizolația unui bloc întreg. Rezultatul este vizibil atât estetic cât și în facturile la energie ale locatarilor.",
                author: "Dorel Iancu",
                role: "Președinte Asociație"
              }
            ].map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/5 p-10 rounded-[2.5rem] text-left space-y-6 hover:border-[#a10a0a]/30 transition-all group">
                <div className="flex gap-1 text-[#a10a0a]">
                  {[...Array(5)].map((_, star) => <Star key={star} size={16} fill="#a10a0a" />)}
                </div>
                <p className="text-lg md:text-xl font-medium italic text-gray-300 leading-relaxed group-hover:text-white transition-colors">"{t.text}"</p>
                <div className="pt-6 border-t border-white/5">
                  <p className="font-black uppercase tracking-widest text-sm">{t.author}</p>
                  <p className="text-[#a10a0a] text-[10px] font-bold uppercase tracking-[0.2em]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* --- BLOG --- */}
      <motion.section {...fadeInUp} id="blog" className="py-24 px-4 bg-black border-y border-white/5 text-left">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 space-y-4">
            <h2 className="text-[#a10a0a] font-black text-sm tracking-[0.4em] uppercase">Blog</h2>
            <p className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white uppercase italic">Articole <span className="italic text-gray-500 text-3xl md:text-5xl uppercase tracking-tighter">Tehnice.</span></p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="group flex flex-col md:flex-row bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-red-900/30 transition-all duration-500">
                <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                  <Image src={post.img} alt={post.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="p-8 md:p-10 md:w-3/5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-[10px] font-black text-[#a10a0a] uppercase tracking-widest">
                      <span><Calendar size={12} className="inline mr-1" /> {post.date}</span>
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter italic text-white leading-tight uppercase">{post.title}</h3>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed">{post.excerpt}</p>
                  </div>
                  <button className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:text-[#a10a0a]">CITEȘTE MAI MULT <ChevronRight size={14}/></button>
                </div>
              </div>
            ))}

            <Link 
              href="/blogpost" 
              className="lg:col-span-2 group flex flex-col items-center justify-center py-12 px-8 bg-white/[0.02] border-2 border-dashed border-white/10 rounded-[2.5rem] hover:border-[#a10a0a]/50 hover:bg-white/5 transition-all duration-500 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-[#a10a0a]/10 flex items-center justify-center text-[#a10a0a] group-hover:bg-[#a10a0a] group-hover:text-white transition-all mb-4">
                <ArrowRight size={32} />
              </div>
              <h4 className="text-2xl font-black uppercase tracking-tighter italic text-white">Vezi toate articolele</h4>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Sfaturi tehnice și noutăți din domeniu</p>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* --- CONTACT --- */}
      <motion.section {...fadeInUp} id="contact" className="py-24 px-4 bg-[#0a0a0a] text-left">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div className="space-y-12 text-white">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none italic uppercase">
              Hai să <br/><span className="text-[#a10a0a]">Construim</span>
            </h2>
            <div className="grid gap-8">
              {[
                { icon: <Phone />, label: "Telefon", val: "+40 743 024 413" },
                { icon: <Mail />, label: "Email", val: "contact@inovstil.ro" },
                { icon: <MapPin />, label: "Locație", val: "Baia Mare, România" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-start gap-2 group cursor-pointer">
                  <div className="text-[#a10a0a] mb-1 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none">{item.label}</p>
                  <p className="text-xl font-black italic">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); sendWhatsAppMessage({ ...contactData, type: 'contact' }); }} className="bg-white/5 p-8 md:p-12 rounded-[2.5rem] border border-white/10 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input type="text" placeholder="Nume" required onChange={(e) => setContactData({...contactData, name: e.target.value})} className="bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-[#a10a0a] outline-none text-white text-sm" />
              <input type="email" placeholder="Email" required onChange={(e) => setContactData({...contactData, email: e.target.value})} className="bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-[#a10a0a] outline-none text-white text-sm" />
            </div>
            <textarea placeholder="Descrie proiectul tău..." rows={4} required onChange={(e) => setContactData({...contactData, message: e.target.value})} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl focus:border-[#a10a0a] outline-none text-white text-sm"></textarea>
            <button type="submit" className="w-full bg-[#a10a0a] p-5 rounded-2xl font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-2xl text-[10px]">Trimite pe WhatsApp</button>
          </form>
        </div>
      </motion.section>

      {/* --- FOOTER --- */}
      <footer className="bg-black py-20 px-4 border-t border-white/10 relative text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden border border-white/10">
                <Image src="/logo-icon-inovstil.svg" width={500} height={200} alt="Logo" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase text-white leading-none">Inovstil Construct</span>
            </div>
            <div className="space-y-1">
              <p className="text-white text-[11px] font-black uppercase tracking-widest">INOVSTIL CONSTRUCT SRL</p>
              <p className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">CUI: 35601798 | J24/179/2016</p>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] opacity-80 leading-none pt-2">Calitate Fără Compromis în Maramureș.</p>
            </div>
          </div>
          <div className="text-center space-y-2">
             <div className="text-white text-[10px] font-black tracking-[0.4em] uppercase opacity-90">© {new Date().getFullYear()} INOVSTIL. ALL RIGHTS RESERVED.</div>
             <p className="text-gray-600 text-[9px] font-bold uppercase tracking-[0.2em]">Created by <span className="text-gray-400 hover:text-white transition-colors cursor-pointer tracking-widest uppercase">CRAINIC RARES - Digital Solutions</span>.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-black uppercase tracking-[0.3em] text-white">
            <a href="#services" className="hover:text-[#a10a0a] transition-colors">Servicii</a>
            <a href="#projects" className="hover:text-[#a10a0a] transition-colors">Portofoliu</a>
            <a href="#blog" className="hover:text-[#a10a0a] transition-colors">Blog</a>
            <a href="#contact" className="hover:text-[#a10a0a] transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* --- UI ELEMENTS --- */}
      <button onClick={scrollToTop} className={`fixed bottom-8 right-8 z-[150] p-4 bg-[#a10a0a] text-white rounded-2xl shadow-2xl border border-white/10 transition-all duration-500 hover:scale-110 ${showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}><ArrowUp size={24} /></button>

      {isOfferModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md shadow-2xl" onClick={() => setIsOfferModalOpen(false)}></div>
          <div className="relative bg-[#1a1a1a] border border-white/10 p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-300 text-left">
            <button onClick={() => setIsOfferModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"><X size={20}/></button>
            <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tighter text-white uppercase">Cere Ofertă</h3>
            <p className="text-gray-400 text-sm mb-6">Introdu numărul tău și te contactăm imediat pentru o estimare gratuită.</p>
            <input type="tel" placeholder="Telefon: 07xx xxx xxx" required className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-[#a10a0a] outline-none mb-4 text-white font-bold" value={offerPhone} onChange={(e) => setOfferPhone(e.target.value)} />
            <button onClick={() => { if(offerPhone) { sendWhatsAppMessage({ phone: offerPhone, type: 'oferta' }); setIsOfferModalOpen(false); }}} className="w-full bg-[#a10a0a] p-4 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all text-white uppercase">Trimite Cererea</button>
          </div>
        </div>
      )}
    </div>
  );
}