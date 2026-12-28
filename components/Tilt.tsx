"use client";
import { useRef, ReactNode, CSSProperties } from "react";
/** Carte avec effet 3D (perspective + rotation suivant la souris/le doigt). */
export default function Tilt({ children, className, style, max = 10 }: { children: ReactNode; className?: string; style?: CSSProperties; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(8px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0)"; };
  return (
    <div ref={ref} className={className} style={{ transition: "transform .2s ease-out", transformStyle: "preserve-3d", willChange: "transform", ...style }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
