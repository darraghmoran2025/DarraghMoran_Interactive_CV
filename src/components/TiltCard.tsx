import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/** Drop-in replacement for a static div — adds mouse-reactive 3D tilt. */
export default function TiltCard({ children, className = "", maxTilt = 7 }: Props) {
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 350, damping: 30 });
  const springY = useSpring(rotY, { stiffness: 350, damping: 30 });

  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  return (
    <motion.div
      className={className}
      style={
        {
          rotateX: springX,
          rotateY: springY,
          transformPerspective: 900,
          "--glow-x": glowX,
          "--glow-y": glowY,
        } as React.CSSProperties
      }
      whileHover={{
        boxShadow: "inset 0 0 24px 2px hsl(42 80% 55% / 0.08), 0 4px 24px hsl(42 80% 55% / 0.06)",
      }}
      transition={{ boxShadow: { duration: 0.25 } }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        rotY.set((nx - 0.5) * maxTilt * 2);
        rotX.set((0.5 - ny) * maxTilt * 2);
        glowX.set(nx * 100);
        glowY.set(ny * 100);
      }}
      onMouseLeave={() => { rotX.set(0); rotY.set(0); }}
    >
      {children}
    </motion.div>
  );
}
