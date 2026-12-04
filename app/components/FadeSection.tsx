import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type FadeSectionProps = {
  children: ReactNode;
  fadeOutRange?: [number, number];
};

export function FadeSection({
  children,
  fadeOutRange = [0.85, 1],
}: FadeSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, ...fadeOutRange],
    [0, 1, 1, 0],
  );

  return (
    <motion.section ref={ref} style={{ opacity }}>
      {children}
    </motion.section>
  );
}
