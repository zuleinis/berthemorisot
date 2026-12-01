import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";

export const ThreeDGallery = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  // 0 = current size, 1 = viewport size
  const zoom = useTransform(
    scrollYProgress,
    [0, 1 / 3, 2 / 3, 1],
    [0, 1, 1, 0],
  );

  const scale = useTransform(zoom, [0, 1], [0.8, 1]);

  return (
    <section ref={sectionRef} style={{ height: "300vh" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          style={{
            width: "100%",
            height: "100vh",
            scale,
          }}
        >
          <iframe
            style={{
              border: "none",
              width: "100%",
              height: "100%",
            }}
            src="https://e.fliphtml5.com/berthemorisot/qezz/index.html"
            title="Berthe Morisot's First Impressionist Exhibition Paintings"
            scrolling="no"
            frameBorder="0"
            allowTransparency={true}
            allowFullScreen={true}
          />
        </motion.div>
      </div>
    </section>
  );
};
