import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { Timeline } from "~/components/Timeline";
import { motion, useScroll, useTransform } from "motion/react";
import { ThreeDGallery } from "~/components/3dGallery";
import { VideoCarousel } from "~/components/VideoCarousel";
import { NavBar } from "~/components/NavBar";
import { FadeSection } from "~/components/FadeSection";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Berthe Morisot" },
    { name: "description", content: "Explore the works of Berthe Morisot." },
  ];
}

export default function Home() {
  const { scrollYProgress } = useScroll();

  const backgroundPosition = useTransform(
    scrollYProgress,
    [0, 1],
    ["0% 0%", "0% 100%"],
  );
  return (
    <div className="relative isolate text-slate-900">
      <motion.div
        aria-hidden="true"
        className="impressionist-bg pointer-events-none fixed inset-0 z-0"
        style={{ backgroundPosition }}
      />

      <NavBar />

      <main className="relative z-10">
        <FadeSection fadeOutRange={[0.55, 0.75]}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Welcome />
          </motion.div>
        </FadeSection>
        <FadeSection>
          <h2 className="text-center text-3xl font-bold mt-20">
            Learn about Morisot's career throughout the years
          </h2>
        </FadeSection>
        <p className="text-center">
          <small>
            Timeline information is based on Berthe Morisot's biography by Anne
            Higonnet (1990).
          </small>
        </p>
        <Timeline />
        <FadeSection>
          <h2 className="text-center text-3xl font-bold mb-20">
            Explore the works Morisot exhibited at the First Impressionist
            Exhibition in 1874
          </h2>
          <ThreeDGallery />
        </FadeSection>
        <FadeSection>
          <h2 className="text-center text-3xl font-bold my-20">
            Dive deeper into Morisot's art
          </h2>
          <VideoCarousel />
        </FadeSection>
      </main>
    </div>
  );
}
