import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@mui/material";

const videos = [
  { id: "mgqAfsqkuTs", title: "Berthe Morisot, Young Woman Watering a Shrub" },
  { id: "Y-W8v_S6n34", title: "Berthe Morisot, The Jetty, Isle of Wight" },
];

export function VideoCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  function showVideo(step: number) {
    setDirection(step);
    setCurrent((index) => (index + step + videos.length) % videos.length);
  }

  const video = videos[current];

  return (
    <section id="videos" className="mx-auto max-w-5xl px-6 pb-16">
      <div className="overflow-hidden">
        <motion.div
          key={video.id}
          initial={{ x: direction * 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube.com/embed/${video.id}`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </motion.div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <Button
          type="button"
          onClick={() => showVideo(-1)}
          className="rounded border border-slate-700 px-4 py-2"
        >
          Previous
        </Button>

        <span aria-live="polite">
          {current + 1} / {videos.length}
        </span>

        <Button
          type="button"
          onClick={() => showVideo(1)}
          className="rounded border border-slate-700 px-4 py-2"
        >
          Next
        </Button>
      </div>
    </section>
  );
}
