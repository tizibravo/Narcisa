import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Plus,
  Minus,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICE_CHAPTERS,
  buildWhatsAppLink,
} from './data/services';
import { NarcisaLogo, InstagramIcon } from './components/BrandMark';
import {
  IntroLoader,
  MaskRevealText,
  ParallaxMedia,
  MagneticButton,
} from './components/ReactBitsPrimitives';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState(SERVICE_CHAPTERS[0].id);
  const [makeupModality, setMakeupModality] = useState('En salón (San Nicolás 745)');

  // Smooth scroll Lenis EXCLUSIVO para escritorio (>= 900px y dispositivo no táctil)
  useEffect(() => {
    const isDesktop =
      typeof window !== 'undefined' &&
      window.innerWidth >= 900 &&
      !window.matchMedia('(pointer: coarse)').matches;

    if (!isDesktop) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const currentChapter =
    SERVICE_CHAPTERS.find((c) => c.id === activeChapterId) || SERVICE_CHAPTERS[0];

  const toggleChapter = (id) => {
    setActiveChapterId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F6F6F4]">
      <IntroLoader />

      {/* NAVBAR EDITORIAL DE 3 EJES */}
      <header className="sticky top-0 z-40 bg-[#0B0B0C]/95 border-b hairline-dark">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
          {/* Eje Izquierdo: Ubicación */}
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F6F6F4]/75 hover:text-[#C6A87C] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C6A87C]" />
            <span>{BUSINESS_INFO.address} · Pergamino</span>
          </a>

          {/* Eje Central: Identidad */}
          <a href="#inicio" aria-label="Inicio Narcisa">
            <NarcisaLogo />
          </a>

          {/* Eje Derecho: Navegación + CTA */}
          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.2em] text-[#F6F6F4]/75">
              <a href="#servicios" className="hover:text-[#C6A87C] transition-colors">
                Tratamientos
              </a>
              <a href="#espacio" className="hover:text-[#C6A87C] transition-colors">
                El Espacio
              </a>
              <a href="#ubicacion" className="hover:text-[#C6A87C] transition-colors">
                Ubicación
              </a>
            </nav>

            <MagneticButton
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 md:px-5 md:py-3 bg-[#C6A87C] text-[#0B0B0C] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#F6F6F4]"
            >
              <span>Tu Turno</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
            </MagneticButton>
          </div>
        </div>
      </header>

      {/* HERO EDITORIAL ASIMÉTRICO 60 / 40 */}
      <section
        id="inicio"
        className="relative border-b hairline-dark"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100svh-5rem)]">
          {/* Columna Izquierda (60% -> 7 cols): Tipografía Monumental */}
          <div className="lg:col-span-7 px-5 md:px-10 py-14 md:py-20 flex flex-col justify-between lg:border-r hairline-dark">
            <div>
              <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#C6A87C] mb-8">
                <span className="w-8 h-[1px] bg-[#C6A87C]" />
                <span>{BUSINESS_INFO.tagline}</span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] leading-[1.02] font-normal tracking-tight">
                <MaskRevealText immediate delay={0.55}>
                  El lugar donde
                </MaskRevealText>
                <MaskRevealText immediate delay={0.65}>
                  la <span className="italic text-[#C6A87C]">belleza</span> y el
                </MaskRevealText>
                <MaskRevealText immediate delay={0.75}>
                  <span className="italic">bienestar</span> se
                </MaskRevealText>
                <MaskRevealText immediate delay={0.85}>
                  encuentran.
                </MaskRevealText>
              </h1>

              <p className="mt-8 max-w-lg text-sm md:text-base text-[#F6F6F4]/70 leading-relaxed font-light">
                Un espacio integral en el corazón de Pergamino dedicado al cuidado capilar,
                estética facial, diseño de mirada y tratamientos corporales personalizados.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 bg-[#F6F6F4] text-[#0B0B0C] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A87C]"
                >
                  <span>Reservar por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </MagneticButton>

                <a
                  href="#servicios"
                  className="px-6 py-4 border hairline-dark text-xs uppercase tracking-[0.2em] text-[#F6F6F4]/85 hover:border-[#C6A87C] hover:text-[#C6A87C] transition-colors"
                >
                  Explorar Carta de Servicios
                </a>
              </div>
            </div>

            {/* Franja inferior de datos reales anclados */}
            <div className="mt-14 pt-6 border-t hairline-dark grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#F6F6F4]/45">
                  Dirección
                </span>
                <span className="mt-1 block text-[#F6F6F4]/90 font-medium">
                  {BUSINESS_INFO.address}, Pergamino
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#F6F6F4]/45">
                  Turnos Directos
                </span>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-[#C6A87C] font-medium hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#F6F6F4]/45">
                  Modalidad Especial
                </span>
                <span className="mt-1 block text-[#F6F6F4]/90">
                  Maquillaje y peinado en salón o a domicilio
                </span>
              </div>
            </div>
          </div>

          {/* Columna Derecha (40% -> 5 cols): Fotografía Editorial con Parallax */}
          <div className="lg:col-span-5 relative min-h-[440px] lg:min-h-full bg-[#141416] flex flex-col justify-between p-5 md:p-8">
            <div className="relative flex-1 min-h-[380px] border hairline-dark">
              <ParallaxMedia
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85"
                alt="Narcisa Estética y Peluquería en Pergamino"
                className="w-full h-full"
                imgClassName="grayscale contrast-110 brightness-90"
              />

              {/* Sello flotante sobre borde inferior */}
              <div className="absolute bottom-0 left-0 right-0 bg-[#0B0B0C]/90 border-t hairline-dark p-4 md:p-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#C6A87C]">
                    4 Áreas · 14 Tratamientos
                  </p>
                  <p className="font-serif text-lg text-[#F6F6F4] mt-0.5">
                    Peluquería · Facial · Corporal · Mirada
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Narcisa Pergamino"
                  className="w-10 h-10 border hairline-dark flex items-center justify-center text-[#F6F6F4] hover:border-[#C6A87C] hover:text-[#C6A87C] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 2 (30% BLANCO MARFIL FRÍO): CARTA INTERACTIVA DE SERVICIOS */}
      <section
        id="servicios"
        className="bg-[#F6F6F4] text-[#0B0B0C] py-20 md:py-28 border-b hairline-light"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          {/* Encabezado de sección */}
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b hairline-light gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#9B7E53] font-medium">
                Carta de Tratamientos
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.04]">
                <MaskRevealText>
                  Especialidades del <span className="italic">Espacio Integral</span>
                </MaskRevealText>
              </h2>
            </div>

            <p className="max-w-md text-sm text-[#0B0B0C]/70 leading-relaxed">
              Seleccioná una especialidad para ver el detalle de cada tratamiento y
              enviar tu consulta directa por WhatsApp con el servicio preseleccionado.
            </p>
          </div>

          {/* Layout Asimétrico: Índice Editorial a la izquierda + Visor Visual Fijo en Desktop a la derecha */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8">
            {/* Columna Índice (7 cols) */}
            <div className="lg:col-span-7 divide-y divide-[#0B0B0C]/15 border-b hairline-light">
              {SERVICE_CHAPTERS.map((chapter) => {
                const isOpen = activeChapterId === chapter.id;

                return (
                  <div
                    key={chapter.id}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 1024) {
                        setActiveChapterId(chapter.id);
                      }
                    }}
                    className="py-7 md:py-9 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleChapter(chapter.id)}
                      className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="font-serif italic text-xl md:text-2xl text-[#9B7E53]">
                          {chapter.number}.
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight group-hover:text-[#9B7E53] transition-colors">
                            {chapter.title}
                          </h3>
                          <p className="text-xs md:text-sm text-[#0B0B0C]/65 mt-1.5 max-w-xl">
                            {chapter.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="w-9 h-9 shrink-0 border hairline-light flex items-center justify-center group-hover:border-[#0B0B0C] transition-colors mt-1">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#0B0B0C]" />
                        ) : (
                          <Plus className="w-4 h-4 text-[#0B0B0C]" />
                        )}
                      </span>
                    </button>

                    {/* Despliegue de tratamientos reales */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-7 pl-0 md:pl-12 space-y-4">
                            {chapter.items.map((item) => {
                              const customMsg = item.hasModalitySelector
                                ? `Hola Narcisa! Quisiera consultar por ${item.name} (${makeupModality}).`
                                : `Hola Narcisa! Quisiera consultar disponibilidad y valor para: ${item.name}.`;

                              return (
                                <div
                                  key={item.name}
                                  className="p-4 md:p-5 bg-white border hairline-light flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#9B7E53] transition-colors"
                                >
                                  <div className="space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2.5">
                                      <h4 className="font-medium text-base text-[#0B0B0C]">
                                        {item.name}
                                      </h4>
                                      <span className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 bg-[#F6F6F4] border hairline-light text-[#9B7E53] font-medium">
                                        {item.tag}
                                      </span>
                                    </div>
                                    <p className="text-xs md:text-sm text-[#0B0B0C]/65 leading-relaxed">
                                      {item.detail}
                                    </p>

                                    {/* Selector exclusivo para Maquillaje y Peinado (Salón o Domicilio) */}
                                    {item.hasModalitySelector && (
                                      <div className="pt-2 flex flex-wrap items-center gap-2">
                                        {[
                                          'En salón (San Nicolás 745)',
                                          'A domicilio',
                                        ].map((option) => {
                                          const selected = makeupModality === option;
                                          return (
                                            <button
                                              key={option}
                                              type="button"
                                              onClick={() => setMakeupModality(option)}
                                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                                                selected
                                                  ? 'bg-[#0B0B0C] text-[#F6F6F4] border-[#0B0B0C]'
                                                  : 'bg-[#F6F6F4] text-[#0B0B0C]/75 hairline-light hover:border-[#0B0B0C]'
                                              }`}
                                            >
                                              {selected && <Check className="w-3 h-3 text-[#C6A87C]" />}
                                              <span>{option}</span>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>

                                  <a
                                    href={buildWhatsAppLink(customMsg)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0B0B0C] text-[#F6F6F4] text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-[#9B7E53] hover:text-white transition-colors"
                                  >
                                    <span>Consultar</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Columna Visor Editorial (5 cols - visible en escritorio) */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="sticky top-28 border hairline-light bg-white p-5">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#141416]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentChapter.id}
                      src={currentChapter.image}
                      alt={currentChapter.imageAlt}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  <div className="absolute top-4 left-4 bg-[#0B0B0C] text-[#F6F6F4] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em]">
                    Capítulo {currentChapter.number}
                  </div>
                </div>

                <div className="pt-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl text-[#0B0B0C]">
                      {currentChapter.title}
                    </p>
                    <p className="text-xs text-[#0B0B0C]/60 mt-0.5">
                      {currentChapter.items.length} servicios disponibles en esta área
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppLink(
                      `Hola Narcisa! Me gustaría recibir asesoramiento sobre ${currentChapter.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 shrink-0 bg-[#0B0B0C] text-[#F6F6F4] flex items-center justify-center hover:bg-[#9B7E53] transition-colors"
                    aria-label={`Consultar por ${currentChapter.title}`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: MANIFIESTO & EXPERIENCIA EN SALÓN */}
      <section id="espacio" className="py-20 md:py-28 border-b hairline-dark bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#C6A87C] mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Atención Personalizada en Pergamino</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
                Un mismo lugar para resolver tu <span className="italic text-[#C6A87C]">rutina estética</span> de principio a fin.
              </h2>

              <p className="mt-6 text-sm md:text-base text-[#F6F6F4]/70 leading-relaxed font-light">
                En Narcisa integramos peluquería, salud capilar, estética facial y corporal
                en un ambiente cálido y reservado en pleno centro de Pergamino. Cada sesión
                comienza escuchando lo que buscás para recomendarte el protocolo adecuado.
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t hairline-dark">
                <div>
                  <span className="font-serif italic text-2xl text-[#C6A87C]">I.</span>
                  <h3 className="text-sm uppercase tracking-[0.18em] font-medium mt-2">
                    Atención con Turno Previo
                  </h3>
                  <p className="text-xs text-[#F6F6F4]/60 mt-1.5 leading-relaxed">
                    Coordinación directa por WhatsApp para respetar tus tiempos sin esperas innecesarias.
                  </p>
                </div>

                <div>
                  <span className="font-serif italic text-2xl text-[#C6A87C]">II.</span>
                  <h3 className="text-sm uppercase tracking-[0.18em] font-medium mt-2">
                    En Salón o a Domicilio
                  </h3>
                  <p className="text-xs text-[#F6F6F4]/60 mt-1.5 leading-relaxed">
                    Flexibilidad para servicios de maquillaje y peinado en eventos sociales.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-6">
              <div className="aspect-[3/4] border hairline-dark overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
                  alt="Estilismo y cuidado profesional en Narcisa"
                  loading="lazy"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="aspect-[3/4] border hairline-dark overflow-hidden mt-8 md:mt-14">
                <img
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80"
                  alt="Bienestar y estética facial en Pergamino"
                  loading="lazy"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: UBICACIÓN, MAPA Y CONVERSIÓN FINAL */}
      <footer id="ubicacion" className="bg-[#0B0B0C] pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b hairline-dark">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <NarcisaLogo />
                <p className="font-serif italic text-2xl md:text-3xl text-[#F6F6F4]/90 mt-6">
                  “{BUSINESS_INFO.manifesto}”
                </p>

                <div className="mt-8 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#F6F6F4]">{BUSINESS_INFO.address}</p>
                      <p className="text-[#F6F6F4]/60 text-xs">{BUSINESS_INFO.city}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                    <div>
                      <a
                        href={buildWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#F6F6F4] hover:text-[#C6A87C] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <p className="text-[#F6F6F4]/60 text-xs">Turnos y consultas vía WhatsApp</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <InstagramIcon className="w-4 h-4 text-[#C6A87C] shrink-0 mt-1" />
                    <div>
                      <a
                        href={BUSINESS_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#F6F6F4] hover:text-[#C6A87C] transition-colors"
                      >
                        {BUSINESS_INFO.instagramHandle}
                      </a>
                      <p className="text-[#F6F6F4]/60 text-xs">Resultados, novedades y promociones</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <MagneticButton
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#C6A87C] text-[#0B0B0C] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#F6F6F4]"
                >
                  <span>Agendar Turno Ahora</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </MagneticButton>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 border hairline-dark text-xs uppercase tracking-[0.18em] text-[#F6F6F4]/80 hover:border-[#C6A87C] hover:text-[#C6A87C] transition-colors"
                >
                  Cómo Llegar
                </a>
              </div>
            </div>

            {/* Mapa embebido limpio con contraste adaptado */}
            <div className="lg:col-span-7 border hairline-dark bg-[#141416] min-h-[320px] relative">
              <iframe
                title="Ubicación de Narcisa Peluquería y Estética en San Nicolás 745, Pergamino"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[320px] border-0 grayscale invert contrast-90 opacity-85"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-[#F6F6F4]/45">
            <p>© {new Date().getFullYear()} NARCISA — Peluquería & Estética Integral.</p>
            <p>San Nicolás 745 · Pergamino</p>
          </div>
        </div>
      </footer>
    </div>
  );
}