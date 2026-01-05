"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ChevronRight, Phone, Mail, MapPin, Menu, X, ArrowUp, Home as HomeIcon, LayoutGrid
} from "lucide-react";
import { sendWhatsAppMessage } from "../utils/whatsapp";

export default function Portofoliu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [offerPhone, setOfferPhone] = useState("");

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const allProjects = [
    { 
      id: 1, 
      title: "Genezio Palas", 
      category: "Evenimente / Lux", 
      desc: "Execuție completă pentru sala de evenimente Genezio Palas. Finisaje premium și structură complexă.",
      img: "https://i.ibb.co/xtC0xCZt/Inovstil-parteneriat-Genezio-Palas.jpg" 
    },
    { 
      id: 2, 
      title: "Ansamblu Rezidențial", 
      category: "Termoizolații / Fațade", 
      desc: "Sistem complet de izolare termică A+ și tencuială decorativă siliconată pentru un bloc de locuințe.",
      img: "https://i.ibb.co/CKtQzGq1/Inovstil-Fatada-bloc.jpg" 
    },
    { 
      id: 3, 
      title: "Interior Design Modern", 
      category: "Finisaje Interioare", 
      desc: "Compartimentări gips-carton, scafe luminoase și placări ceramice de mari dimensiuni.",
      img: "https://i.ibb.co/cSnPCx1L/Inovstil-Finisaje-Interioare.jpg" 
    },
    { 
      id: 4, 
      title: "Vila Nord", 
      category: "Construcții Generale", 
      desc: "Construcție la roșu și gri pentru o locuință unifamilială cu design arhitectural modern.",
      img: "https://i.ibb.co/Kj2qzXV9/Inovstil-Fatade-moderne.jpg" 
    },
    { 
      id: 5, 
      title: "Hala Industrială Maramureș", 
      category: "Industrial", 
      desc: "Structură metalică și închideri cu panouri sandwich pentru un spațiu de depozitare.",
      img: "https://images.unsplash.com/photo-1581094794329-c627a92ad1ab?q=80&w=800" 
    },
    { 
      id: 6, 
      title: "Renovare Fațadă Clădire Birouri", 
      category: "Eficiență Energetică", 
      desc: "Reabilitare termică și estetică folosind vată bazaltică și elemente decorative.",
      img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800" 
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#a10a0a] overflow-x-hidden font-sans">
      
      {/* --- NAVIGATION (COPIED) --- */}
      <nav className="fixed w-full z-[100] px-4 py-4 top-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between bg-black/60 backdrop-blur-2xl border border-white/10 p-4 rounded-2xl md:rounded-3xl shadow-2xl relative z-[110]">
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-red-900/10">
              <Image 
                src="https://i.ibb.co/bgk5MfJh/462120453-2744663799040262-6924710197795464959-n.jpg" 
                alt="Inovstil Logo" 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-lg font-black tracking-tighter uppercase leading-none">Inovstil <span className="text-[#a10a0a]">Construct</span></span>
            </div>
          </Link>
          <div className="hidden lg:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] uppercase text-gray-400">
            <Link href="/#services" className="hover:text-white transition-colors uppercase">Tehnologii</Link>
            <Link href="/portofoliu" className="text-white transition-colors uppercase">Portofoliu</Link>
            <Link href="/#blog" className="hover:text-white transition-colors uppercase">Blog</Link>
            <Link href="/#contact" className="hover:text-white transition-colors uppercase">Contact</Link>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setIsOfferModalOpen(true)} className="hidden sm:block bg-[#a10a0a] hover:bg-white hover:text-black text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all uppercase tracking-widest">CERE OFERTĂ</button>
            <button onClick={toggleMenu} className="lg:hidden p-2 text-white hover:bg-white/10 rounded-xl transition-colors relative z-[120]">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO / BREADCRUMB SECTION --- */}
      <section className="pt-40 pb-20 px-4 bg-gradient-to-b from-[#111] to-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          {/* BREADCRUMB */}
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/5">
            <Link href="/" className="hover:text-[#a10a0a] transition-colors flex items-center gap-1"><HomeIcon size={12}/> Acasă</Link>
            <ChevronRight size={10} className="text-[#a10a0a]"/>
            <span className="text-white italic">Portofoliu Proiecte</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none text-left">
            PROIECTE DE <br /> <span className="text-[#a10a0a] italic">REFERINȚĂ</span>
          </h1>
          <p className="text-gray-400 mt-6 max-w-2xl text-lg font-medium text-left">
            O selecție a celor mai importante lucrări marca Inovstil Construct. De la structuri rezidențiale complexe la spații de evenimente de lux.
          </p>
        </div>
      </section>

      {/* --- PROJECTS GRID --- */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project) => (
            <div key={project.id} className="group bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-[#a10a0a]/50 transition-all duration-500 flex flex-col">
              <div className="relative h-72 w-full overflow-hidden">
                <Image src={project.img} alt={project.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="bg-[#a10a0a] text-white text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full">{project.category}</span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow text-left">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 group-hover:text-[#a10a0a] transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">{project.desc}</p>
                <button onClick={() => setIsOfferModalOpen(true)} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white hover:text-[#a10a0a] transition-colors">
                  Solicită un proiect similar <ChevronRight size={14}/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER (COPIED) --- */}
      <footer className="bg-black py-20 px-4 border-t border-white/10 relative text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-left">
          <div className="text-center md:text-left space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden border border-white/10">
                <Image src="https://i.ibb.co/bgk5MfJh/462120453-2744663799040262-6924710197795464959-n.jpg" alt="Logo" fill className="object-cover" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase text-white leading-none">Inovstil Construct</span>
            </div>
            <div className="space-y-1">
              <p className="text-white text-[11px] font-black uppercase tracking-widest">INOVSTIL CONSTRUCT SRL</p>
              <p className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">CUI: 35601798 | 	J24/179/2016</p>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] opacity-80 leading-none pt-2 uppercase">Calitate Fără Compromis în Maramureș.</p>
            </div>
          </div>
          <div className="text-center space-y-2">
             <div className="text-white text-[10px] font-black tracking-[0.4em] uppercase opacity-90">© {new Date().getFullYear()} INOVSTIL. ALL RIGHTS RESERVED.</div>
             <p className="text-gray-600 text-[9px] font-bold uppercase tracking-[0.2em]">Created by <span className="text-gray-400 hover:text-white transition-colors cursor-pointer tracking-widest uppercase">RADEV - Digital Solutions.</span>.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-black uppercase tracking-[0.3em] text-white uppercase">
            <Link href="/#services" className="hover:text-[#a10a0a] transition-colors">Servicii</Link>
            <Link href="/portofoliu" className="hover:text-[#a10a0a] transition-colors">Portofoliu</Link>
            <Link href="/#blog" className="hover:text-[#a10a0a] transition-colors">Blog</Link>
            <Link href="/#contact" className="hover:text-[#a10a0a] transition-colors">Contact</Link>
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
            <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tighter text-white uppercase italic">Cere Ofertă</h3>
            <p className="text-gray-400 text-sm mb-6">Introdu numărul tău și te contactăm imediat pentru o estimare gratuită.</p>
            <input type="tel" placeholder="Telefon: 07xx xxx xxx" required className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-[#a10a0a] outline-none mb-4 text-white font-bold" value={offerPhone} onChange={(e) => setOfferPhone(e.target.value)} />
            <button onClick={() => { if(offerPhone) { sendWhatsAppMessage({ phone: offerPhone, type: 'oferta' }); setIsOfferModalOpen(false); }}} className="w-full bg-[#a10a0a] p-4 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all text-white uppercase">Trimite Cererea</button>
          </div>
        </div>
      )}
    </div>
  );
}