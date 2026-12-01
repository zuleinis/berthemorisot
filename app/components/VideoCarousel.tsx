import { useState } from "react";
import { motion } from "motion/react";

const videos = [
  { id: "1-5tnbp5s0I", title: "First video" },
  { id: "mgqAfsqkuTs", title: "Second video" },
  { id: "Y-W8v_S6n34", title: "Third video" },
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
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-6 text-center text-3xl font-semibold">Videos</h2>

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
        <button
          type="button"
          onClick={() => showVideo(-1)}
          className="rounded border border-slate-700 px-4 py-2"
        >
          Previous
        </button>

        <span aria-live="polite">
          {current + 1} / {videos.length}
        </span>

        <button
          type="button"
          onClick={() => showVideo(1)}
          className="rounded border border-slate-700 px-4 py-2"
        >
          Next
        </button>
      </div>
    </section>
  );
}
