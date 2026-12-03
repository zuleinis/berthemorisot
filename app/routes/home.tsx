import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { Timeline } from "~/components/Timeline";
import { motion, useScroll, useTransform } from "motion/react";
import { ThreeDGallery } from "~/components/3dGallery";
import { VideoCarousel } from "~/components/VideoCarousel";
import { NavBar } from "~/components/NavBar";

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
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #F5DDD8, #FBF7EA, #F5DEC9)",
          backgroundSize: "100% 200%",
          backgroundPosition,
        }}
      />

      <NavBar />

      <main className="relative z-10">
        <Welcome />
        <h2 className="text-center text-3xl font-bold mb-4">Timeline</h2>
        <Timeline />
        <h2 className="text-center text-3xl font-bold mb-4">3D Gallery</h2>
        <ThreeDGallery />
        <h2 className="text-center text-3xl font-bold mb-4">Video Carousel</h2>
        <VideoCarousel />
      </main>
    </div>
  );
}
