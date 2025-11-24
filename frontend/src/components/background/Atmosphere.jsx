import { useEffect, useMemo, useRef } from 'react';
import AuroraScene from './AuroraScene';

const createParticles = (count) =>
  Array.from({ length: count }, (_, idx) => ({
    id: idx,
    left: `${Math.random() * 100}vw`,
    top: `${Math.random() * 100}vh`,
    duration: 4 + Math.random() * 4,
    delay: Math.random() * 3,
    scale: 0.3 + Math.random() * 1.7,
  }));

const Atmosphere = () => {
  const fogRef = useRef(null);
  const fogRef2 = useRef(null);
  const gridRef = useRef(null);
  const particles = useMemo(() => createParticles(60), []);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = 0;
    let raf;

    const lerp = (start, end, amount) => start + (end - start) * amount;

    const handleMouse = (event) => {
      const { innerWidth, innerHeight } = window;
      targetMouseX = (event.clientX - innerWidth / 2) / (innerWidth / 2);
      targetMouseY = (event.clientY - innerHeight / 2) / (innerHeight / 2);
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const animate = () => {
      mouseX = lerp(mouseX, targetMouseX, 0.06);
      mouseY = lerp(mouseY, targetMouseY, 0.06);

      const layers = [
        { ref: fogRef.current, strength: 20 },
        { ref: fogRef2.current, strength: 40 },
      ];

      layers.forEach((layer) => {
        if (!layer.ref) return;
        const moveX = mouseX * layer.strength;
        const moveY = mouseY * layer.strength + scrollY * 0.08;
        layer.ref.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.08)`;
      });

      if (gridRef.current) {
        gridRef.current.style.transform = `translate(${mouseX * 10}px, ${mouseY * 10}px) scale(1.02)`;
      }

      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('scroll', handleScroll);
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0">
      <div
        ref={fogRef}
        className="absolute inset-0 bg-gradient-to-b from-sapphire/65 via-midnight/40 to-transparent blur-3xl opacity-70"
      />
      <div
        ref={fogRef2}
        className="absolute inset-0 bg-gradient-to-tr from-gold/15 via-transparent to-transparent blur-[120px] opacity-70"
      />
      <div
        ref={gridRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(circle_at_center,_rgba(240,198,116,0.15),_transparent_52%)]"
      />
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="absolute rounded-full bg-gold/35 shadow-glow"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.scale * 4}px`,
              height: `${particle.scale * 4}px`,
              animation: `pulse ${particle.duration}s ease-in-out ${particle.delay}s infinite alternate`,
            }}
          />
        ))}
      </div>
      <AuroraScene />
    </div>
  );
};

export default Atmosphere;


