import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Magnetic hover wrapper: the element gently follows the cursor when the
 * pointer is near, then eases back to center on leave. Translates the
 * element (no layout shift) using spring-smoothed motion values.
 */
export default function Magnet({ children, strength = 0.35, className = '', as = 'div' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const relX = e.clientX - (r.left + r.width / 2);
    const relY = e.clientY - (r.top + r.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy, willChange: 'transform' }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}