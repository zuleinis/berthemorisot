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
        className="impressionist-bg pointer-events-none fixed inset-0 z-0"
        style={{ backgroundPosition }}
      />

      <NavBar />

      <main className="relative z-10">
        <Welcome />
        <h2 className="text-center text-3xl font-bold mt-20">
          Learn about Morisot's career throughout the years
        </h2>
        <p className="text-center">
          <small>
            Timeline information is based on Berthe Morisot's biography by Anne
            Higonnet (1990).
          </small>
        </p>
        <Timeline />
        <h2 className="text-center text-3xl font-bold mb-20">
          Explore the works Morisot exhibited at the First Impressionist
          Exhibition in 1874
        </h2>
        <ThreeDGallery />
        <h2 className="text-center text-3xl font-bold my-20">
          Dive deeper into Morisot's art
        </h2>
        <VideoCarousel />
      </main>
    </div>
  );
}
