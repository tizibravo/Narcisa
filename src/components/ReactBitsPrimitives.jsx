import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'motion/react';

/**
 * 1. IntroLoader:
 * Cortina editorial no bloqueante (nunca bloquea el scroll del body).
 * Dibuja la flor de loto en vector y se desvanece en 1.1s.
 */
export function IntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-[#0B0B0C]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 40" fill="none" className="w-16 h-10 mb-3">
        <motion.path
          d="M32 6C35 12 35 18 32 23C29 18 29 12 32 6Z"
          stroke="#C6A87C"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        />
        <motion.path
          d="M32 23C26.5 18 20.5 15 15.5 15.8C17.5 21 23 24 29.5 24.5"
          stroke="#C6A87C"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
        />
        <motion.path
          d="M32 23C37.5 18 43.5 15 48.5 15.8C46.5 21 41 24 34.5 24.5"
          stroke="#C6A87C"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
        />
      </svg>
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="font-serif text-lg tracking-[0.35em] text-[#F6F6F4]"
      >
        NARCISA
      </motion.span>
    </motion.div>
  );
}

/**
 * 2. MaskRevealText:
 * Revelado vertical acelerado por GPU (transform Y sin blur) para mantener 60 FPS en celular.
 * Usa `immediate` para elementos above-the-fold (Hero) y `whileInView` seguro para secciones inferiores.
 */
export function MaskRevealText({
  children,
  className = '',
  delay = 0,
  as = 'div',
  immediate = false,
}) {
  const Component = motion[as] || motion.div;

  const animationProps = immediate
    ? {
        initial: { y: '105%' },
        animate: { y: '0%' },
      }
    : {
        initial: { y: '105%' },
        whileInView: { y: '0%' },
        viewport: { once: true, amount: 0.1 },
      };

  return (
    <span className={`block overflow-hidden pb-1.5 -mb-1.5 ${className}`}>
      <Component
        {...animationProps}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="block will-change-transform"
      >
        {children}
      </Component>
    </span>
  );
}

/**
 * 3. ParallaxMedia:
 * Desplazamiento vertical sutil ligado al scroll con GPU translate3d.
 */
export function ParallaxMedia({ src, alt, className = '', imgClassName = '' }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        loading="eager"
        className={`w-full h-[114%] -mt-[7%] object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * 4. MagneticButton:
 * Atracción magnética física en punteros de escritorio; respuesta táctil limpia en móvil.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  target,
  rel,
  strength = 0.22,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 900 || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Tag = href ? motion.a : motion.button;

  return (
    <Tag
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center transition-colors duration-300 cursor-pointer ${className}`}
    >
      {children}
    </Tag>
  );
}