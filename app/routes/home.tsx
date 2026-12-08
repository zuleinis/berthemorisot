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
      <footer
        aria-labelledby="references-heading"
        className="relative z-10 mx-auto max-w-5xl px-6 pb-16 pt-12"
      >
        <h2 id="references-heading" className="mb-6 text-center text-3xl font-bold">
          References
        </h2>
        <ul className="space-y-4">
          <li className="pl-8 -indent-8">
            Higonnet, A. (1990). <em>Berthe Morisot.</em> Harper &amp; Row.
          </li>
          <li className="pl-8 -indent-8">
            Société anonyme des artistes peintres, sculpteurs, graveurs. (1874).{" "}
            <em>Catalogue : Première exposition</em> [First exhibition catalogue].{" "}
            <a
              href="https://gallica.bnf.fr/ark:/12148/bpt6k994614t/f18.item"
              className="break-all underline"
            >
              https://gallica.bnf.fr/ark:/12148/bpt6k994614t/f18.item
            </a>
          </li>
        </ul>
      </footer>
    </div>
  );
}
