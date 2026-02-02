'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, useInView } from 'framer-motion';
import { Cormorant_Garamond, Manrope, Cinzel_Decorative, Pinyon_Script } from 'next/font/google';
import { ReactLenis } from '@studio-freight/react-lenis';
import { MapPin, ArrowRight, Gift, Calendar, Music } from 'lucide-react';

// --- 1. CONFIGURAÇÃO DE TIPOGRAFIA DE LUXO ---
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant'
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '600'],
  variable: '--font-manrope'
});

const decorative = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-decorative'
});

const script = Pinyon_Script({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script'
});

// --- 2. COMPONENTES UI GLOBAIS ---

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      // Detecta se está sobre um elemento clicável
      const target = e.target as HTMLElement;
      setIsHovering(target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') !== null);
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 bg-amber-200 rounded-full mix-blend-difference pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: mousePosition.x - (isHovering ? 24 : 8),
        y: mousePosition.y - (isHovering ? 24 : 8),
        scale: isHovering ? 3 : 1,
        opacity: isHovering ? 0.5 : 1
      }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
    />
  );
};

const SectionDivider = () => (
  <div className="w-full flex justify-center py-20 opacity-20">
    <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-amber-200 to-transparent" />
  </div>
);

// --- 3. SEÇÃO HERO: "CELESTIAL" ---

const CelestialHero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Mouse Glow logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden bg-[#020202] flex items-center justify-center"
    >
      <motion.div style={{ opacity, scale: 1.1 }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        {/* VIDEO PLACEHOLDER - Substitua pelo vídeo real */}
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale brightness-50" />
      </motion.div>

      {/* Particles */}
      <div className="absolute inset-0 z-10 opacity-40 pointer-events-none">
        <div className="absolute w-1 h-1 bg-amber-200 rounded-full blur-[1px] top-1/4 left-1/4 animate-pulse" />
        <div className="absolute w-2 h-2 bg-white/50 rounded-full blur-[2px] top-3/4 left-2/3 animate-pulse delay-700" />
      </div>

      <div className="relative z-20 flex flex-col items-center text-center mix-blend-screen px-4">
        <motion.div
          initial={{ opacity: 0, letterSpacing: '0em' }}
          animate={{ opacity: 1, letterSpacing: '0.5em' }}
          transition={{ duration: 2 }}
          className="font-decorative text-amber-100/60 text-[10px] md:text-xs uppercase mb-12"
        >
          The Wedding Celebration
        </motion.div>

        <motion.h1 style={{ y: y1 }} className="font-cormorant text-6xl md:text-[9rem] text-white leading-none italic font-light">
          Arthur
        </motion.h1>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="font-script text-5xl md:text-8xl text-amber-300 my-2 md:-my-8 z-30 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]"
        >
          &
        </motion.div>

        <motion.h1 style={{ y: y2 }} className="font-cormorant text-6xl md:text-[9rem] text-white leading-none italic font-light">
          Helena
        </motion.h1>
      </div>

      <div className="absolute bottom-10 left-0 right-0 flex justify-center z-20">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-manrope text-[8px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

// --- 4. SEÇÃO: HORIZONTAL GALLERY (MUSEUM) ---

const GallerySection = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  const chapters = [
    { title: "O Primeiro Olhar", date: "2018", img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { title: "O Sim", date: "Paris, 2024", img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2000" },
    { title: "A Jornada", date: "Together", img: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { title: "Para Sempre", date: "Future", img: "https://plus.unsplash.com/premium_photo-1664530452596-e1c17e342876?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  ];

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#050505]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-20 pl-10 md:pl-40 pr-20">

          <div className="flex flex-col justify-center min-w-[300px] md:min-w-[40vw]">
            <h2 className="font-cormorant text-5xl md:text-8xl text-white leading-[1.1]">
              Nossa <br /> <span className="italic text-amber-200/80">História</span>
            </h2>
            <p className="font-manrope text-stone-400 mt-8 max-w-sm text-sm leading-loose tracking-wide">
              Como estrelas que orbitam uma a outra, nossa trajetória foi escrita muito antes de nos conhecermos. Uma galeria de momentos eternos.
            </p>
          </div>

          {chapters.map((chapter, i) => (
            <div key={i} className="relative h-[50vh] md:h-[70vh] aspect-[2/3] shrink-0 group overflow-hidden">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
              <motion.div
                className="w-full h-full bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000"
                style={{ backgroundImage: `url(${chapter.img})` }}
              />
              <div className="absolute -bottom-10 left-0 group-hover:bottom-6 transition-all duration-500 z-20 px-6">
                <span className="font-manrope text-[9px] text-amber-200 uppercase tracking-widest block mb-2">{chapter.date}</span>
                <h3 className="font-cormorant text-2xl text-white italic">{chapter.title}</h3>
              </div>
            </div>
          ))}

        </motion.div>
      </div>
    </section>
  );
};

// --- 5. SEÇÃO: DETALHES (GRID ASSIMÉTRICO) ---

const DetailsSection = () => {
  const containerRef = useRef(null);

  // 1. Detecta o scroll APENAS desta seção
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // "start end": quando o topo da seção entra na base da tela
    // "center center": quando o centro da seção chega no centro da tela
    offset: ["start end", "center center"]
  });

  // 2. Transforma o progresso do scroll em cor
  // Vai do cinza quase preto (#0a0a0a) para o PRETO ABSOLUTO (#000000)
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5], // Começa assim que entra e termina quando estiver na metade da tela
    ["#0a0a0a", "#000000"]
  );

  return (
    <motion.section
      ref={containerRef}
      style={{ backgroundColor }} // Aplica a cor dinâmica aqui
      className="py-24 md:py-40 text-[#E8E6E3] px-6 relative transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

        {/* Coluna Esquerda: Título */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full lg:sticky lg:top-20">
          <div>
            <span className="font-decorative text-amber-500/50 text-xs tracking-[0.4em] uppercase">The Venue</span>
            <h2 className="font-cormorant text-6xl md:text-8xl mt-6 leading-[0.9]">
              Villa di <br /> <span className="text-stone-500 italic">Geggiano</span>
            </h2>
            <div className="mt-12 w-24 h-[1px] bg-stone-700" />
            <p className="font-manrope text-stone-400 mt-8 text-sm leading-relaxed max-w-sm">
              Siena, Itália. Um palácio do século XIV onde o tempo para. A cerimônia acontecerá nos Jardins dos Ciprestes ao pôr do sol.
            </p>
            <button className="mt-10 flex items-center gap-4 text-xs uppercase tracking-widest text-white hover:text-amber-200 transition-colors group">
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-200">
                <MapPin size={12} />
              </span>
              Ver Mapa
            </button>
          </div>
        </div>

        {/* Coluna Direita: Cards de Informação */}
        <div className="lg:col-span-7 space-y-20 pt-20 lg:pt-0">
          {[
            {
              icon: <Calendar size={20} />,
              title: "Programação",
              content: "16:00 Welcome Drinks \n 17:00 Cerimônia \n 18:30 Jantar Toscano \n 21:00 Festa até o amanhecer"
            },
            {
              icon: <Music size={20} />,
              title: "Dress Code",
              content: "Black Tie Optional. \n Homens: Smoking ou terno escuro. \n Mulheres: Longo. Tons terrosos e jóias são bem-vindos."
            },
            {
              icon: <Gift size={20} />,
              title: "Hospedagem",
              content: "Selecionamos três hotéis boutique na região com tarifas especiais para nossos convidados. O serviço de concierge está à disposição."
            }
          ].map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }} // Ajuste fino para mobile
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              key={idx}
              className="border-t border-stone-800 pt-8 pl-4 group hover:pl-10 transition-all duration-500"
            >
              <div className="text-amber-500/50 mb-4">{item.icon}</div>
              <h3 className="font-cormorant text-4xl mb-4 group-hover:text-amber-100 transition-colors">{item.title}</h3>
              <p className="font-manrope text-stone-500 text-sm whitespace-pre-line leading-loose">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
};

// --- 6. SEÇÃO: GIFT REGISTRY (CARTÕES FLUTUANTES) ---

const GiftRegistry = () => {
  return (
    <section className="py-32 bg-[#050505] overflow-hidden relative">
      <div className="text-center mb-20 relative z-10">
        <span className="font-manrope text-[10px] tracking-[0.4em] uppercase text-stone-500">Registry</span>
        <h2 className="font-cormorant text-5xl md:text-6xl text-white mt-4">Lista de Presentes</h2>
      </div>

      <div className="flex flex-wrap justify-center gap-8 px-4 max-w-6xl mx-auto relative z-10">
        {[
          { title: "Lua de Mel", desc: "Cota para nossa viagem às Maldivas", price: "Contribuir" },
          { title: "Jantar Romântico", desc: "Uma noite especial em Paris", price: "Contribuir" },
          { title: "Nossa Casa", desc: "Ajude-nos a mobiliar o novo lar", price: "Contribuir" }
        ].map((gift, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
            className="w-full md:w-80 h-48 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 flex flex-col justify-between group cursor-pointer hover:bg-white/10 transition-all"
          >
            <div className="flex justify-between items-start">
              <Gift className="text-amber-200/60" size={24} />
              <ArrowRight className="text-white/20 group-hover:text-white transition-colors" size={16} />
            </div>
            <div>
              <h3 className="font-cormorant text-2xl text-white">{gift.title}</h3>
              <p className="font-manrope text-xs text-stone-400 mt-2">{gift.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};

// --- 7. SEÇÃO: RSVP FINAL ---

const RSVP = () => {
  return (
    <section className="relative py-40 px-4 flex items-center justify-center bg-[#0a0a0a]">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-2xl border border-amber-500/20 p-8 md:p-16 bg-[#020202]"
      >
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-amber-200" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-amber-200" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-amber-200" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-amber-200" />

        <div className="text-center mb-10">
          <h2 className="font-cormorant text-5xl text-white italic">R.S.V.P</h2>
          <p className="font-manrope text-stone-500 text-xs tracking-widest mt-4 uppercase">
            Favor confirmar presença até 20 de Agosto
          </p>
        </div>

        <form className="space-y-8">
          <div className="group">
            <input type="text" placeholder="Nome dos Convidados" className="w-full bg-transparent border-b border-stone-800 py-4 text-white font-cormorant text-xl focus:outline-none focus:border-amber-200 transition-colors placeholder:text-stone-700" />
          </div>
          <div className="group">
            <input type="email" placeholder="Email de Contato" className="w-full bg-transparent border-b border-stone-800 py-4 text-white font-cormorant text-xl focus:outline-none focus:border-amber-200 transition-colors placeholder:text-stone-700" />
          </div>
          <button className="w-full py-6 bg-white text-black font-manrope text-xs uppercase tracking-[0.3em] hover:bg-amber-200 transition-colors mt-8">
            Confirmar Presença
          </button>
        </form>
      </motion.div>
    </section>
  );
};

// --- COMPONENTE PRINCIPAL (PAGE) ---

export default function LuxuryWeddingSite() {
  return (
    <ReactLenis root options={{ lerp: 0.07, duration: 1.5, smoothWheel: true }}>
      <main className={`
        bg-[#020202] min-h-screen w-full selection:bg-amber-200 selection:text-black
        ${cormorant.variable} ${manrope.variable} ${decorative.variable} ${script.variable}
      `}>

        <CustomCursor />

        {/* Grão de Filme Global (Cinematic Noise) */}
        <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-[50] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        <CelestialHero />

        <SectionDivider />

        {/* Quote Section */}
        <div className="py-32 text-center px-4 bg-[#050505]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-cormorant text-3xl md:text-5xl text-stone-300 italic leading-relaxed max-w-4xl mx-auto"
          >
            "Amar não é olhar um para o outro, é olhar juntos na mesma direção."
          </motion.p>
          <span className="font-manrope text-[10px] text-stone-600 uppercase tracking-[0.3em] mt-6 block">Saint-Exupéry</span>
        </div>

        <GallerySection />

        <DetailsSection />

        <GiftRegistry />

        <RSVP />

        <footer className="py-20 bg-black text-center border-t border-white/5">
          <h2 className="font-decorative text-2xl text-stone-500 mb-4">A & H</h2>
          <p className="font-manrope text-[9px] text-stone-700 tracking-[0.4em] uppercase">
            With Love, Always.
          </p>
        </footer>

      </main>
    </ReactLenis>
  );
}