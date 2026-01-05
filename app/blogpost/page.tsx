"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ChevronRight, Menu, X, ArrowUp, Home as HomeIcon, Calendar, User, Clock
} from "lucide-react";
import { sendWhatsAppMessage } from "../utils/whatsapp";

export default function Blog() {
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

  const allPosts = [
    {
      id: 1,
      date: "15 Oct 2023",
      author: "Ing. Pop Adrian",
      readTime: "5 min",
      title: "Importanța Termoizolației în 2024",
      excerpt: "Descoperă cum noile standarde nZEB influențează costurile de construcție și eficiența pe termen lung a locuinței tale. Analizăm materiale precum vata bazaltică și polistirenul grafitat.",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800"
    },
    {
      id: 2,
      date: "02 Nov 2023",
      author: "Arh. Maria Dan",
      readTime: "4 min",
      title: "Design Minimalist vs. Durabilitate",
      excerpt: "Echilibrul perfect între estetica modernă și materialele rezistente la intemperii specifice zonei Maramureșului. Cum alegem finisajele exterioare?",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800"
    },
    {
      id: 3,
      date: "10 Dec 2023",
      author: "Echipa Inovstil",
      readTime: "6 min",
      title: "Ghid: Amenajarea unui spațiu comercial",
      excerpt: "De la fluxul de clienți la instalațiile electrice complexe, iată ce trebuie să știi înainte de a începe renovarea unui spațiu de business.",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800"
    },
    {
      id: 4,
      date: "05 Jan 2024",
      author: "Ing. Pop Adrian",
      readTime: "7 min",
      title: "Structuri pe cadre vs. Pereți portanți",
      excerpt: "Analizăm avantajele și dezavantajele celor mai utilizate sisteme structurale în construcția de case moderne în România.",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800"
    },
    {
        id: 5,
        date: "20 Feb 2024",
        author: "Echipa Inovstil",
        readTime: "3 min",
        title: "Tendințe în Finisaje Interioare 2024",
        excerpt: "Microcimentul, panourile decorative și culorile pământii revin în forță. Vezi cum poți transforma interiorul casei tale.",
        img: "https://i.ibb.co/cSnPCx1L/Inovstil-Finisaje-Interioare.jpg"
      }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#a10a0a] overflow-x-hidden font-sans">
      
      {/* --- NAVIGATION --- */}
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
            <Link href="/portofoliu" className="hover:text-white transition-colors uppercase">Portofoliu</Link>
            <Link href="/blog" className="text-white transition-colors uppercase">Blog</Link>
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

      {/* --- HERO SECTION --- */}
      <section className="pt-40 pb-20 px-4 bg-gradient-to-b from-[#111] to-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/5">
            <Link href="/" className="hover:text-[#a10a0a] transition-colors flex items-center gap-1"><HomeIcon size={12}/> Acasă</Link>
            <ChevronRight size={10} className="text-[#a10a0a]"/>
            <span className="text-white italic">Articole & Noutăți</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-none text-left">
            HUB DE <br /> <span className="text-[#a10a0a] italic">CUNOȘTINȚE</span>
          </h1>
          <p className="text-gray-400 mt-6 max-w-2xl text-lg font-medium text-left">
            Explorăm tehnologii de ultimă oră, standarde de eficiență energetică și sfaturi practice pentru proiectul tău de construcție.
          </p>
        </div>
      </section>

      {/* --- BLOG GRID --- */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {allPosts.map((post) => (
            <div key={post.id} className="group bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-[#a10a0a]/50 transition-all duration-500 flex flex-col md:flex-row">
              <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                <Image src={post.img} alt={post.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8 md:p-10 md:w-3/5 flex flex-col justify-between text-left">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-[9px] font-black text-[#a10a0a] uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1 text-gray-500"><Clock size={12} /> {post.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter italic text-white leading-tight group-hover:text-[#a10a0a] transition-colors">{post.title}</h3>
                  <p className="text-gray-400 text-sm font-medium leading-relaxed line-clamp-3">{post.excerpt}</p>
                </div>
                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                   <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#a10a0a]/20 flex items-center justify-center text-[#a10a0a]">
                        <User size={12} />
                      </div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{post.author}</span>
                   </div>
                   <button className="text-[10px] font-black uppercase tracking-[0.2em] text-white hover:text-[#a10a0a] transition-colors">Citește articolul</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black py-20 px-4 border-t border-white/10 relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-left">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden border border-white/10">
                <Image src="https://i.ibb.co/bgk5MfJh/462120453-2744663799040262-6924710197795464959-n.jpg" alt="Logo" fill className="object-cover" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase text-white leading-none">Inovstil Construct</span>
            </div>
            <div className="space-y-1">
              <p className="text-white text-[11px] font-black uppercase tracking-widest">INOVSTIL CONSTRUCT SRL</p>
              <p className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">CUI: 35601798 | J24/179/2016</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-black uppercase tracking-[0.3em] text-white">
            <Link href="/#services" className="hover:text-[#a10a0a] transition-colors">Servicii</Link>
            <Link href="/portofoliu" className="hover:text-[#a10a0a] transition-colors">Portofoliu</Link>
            <Link href="/blog" className="hover:text-[#a10a0a] transition-colors">Blog</Link>
            <Link href="/#contact" className="hover:text-[#a10a0a] transition-colors">Contact</Link>
          </div>
        </div>
      </footer>

      {/* --- UI ELEMENTS --- */}
      <button onClick={scrollToTop} className={`fixed bottom-8 right-8 z-[150] p-4 bg-[#a10a0a] text-white rounded-2xl shadow-2xl border border-white/10 transition-all duration-500 hover:scale-110 ${showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}><ArrowUp size={24} /></button>

      {isOfferModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md shadow-2xl" onClick={() => setIsOfferModalOpen(false)}></div>
          <div className="relative bg-[#1a1a1a] border border-white/10 p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl text-left">
            <button onClick={() => setIsOfferModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"><X size={20}/></button>
            <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tighter text-white">Cere Ofertă</h3>
            <p className="text-gray-400 text-sm mb-6">Introdu numărul tău și te contactăm imediat pentru o estimare gratuită.</p>
            <input type="tel" placeholder="Telefon: 07xx xxx xxx" required className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:border-[#a10a0a] outline-none mb-4 text-white font-bold" value={offerPhone} onChange={(e) => setOfferPhone(e.target.value)} />
            <button onClick={() => { if(offerPhone) { sendWhatsAppMessage({ phone: offerPhone, type: 'oferta' }); setIsOfferModalOpen(false); }}} className="w-full bg-[#a10a0a] p-4 rounded-xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all text-white">Trimite Cererea</button>
          </div>
        </div>
      )}
    </div>
  );
}