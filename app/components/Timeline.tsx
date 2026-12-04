import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ScrollingTimelineEvent } from "./ScrollingTimelineEvent";
import { timelineEvents } from "../../data";
import { FadingTimelineImage } from "./FadingTimelineImage";
import { TimelineProgress } from "./TimelineProgress";

export const Timeline = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const total = timelineEvents.length;

  const scrollYProgress = useTransform(
    sectionProgress,
    [0, 1 / (total + 1), 1],
    [0, 0.5 / total, 1],
  );

  const timelineOpacity = useTransform(
    sectionProgress,
    [0, 0.06, 0.94, 1],
    [0, 1, 1, 0],
  );

  const eventDuration = 1 / timelineEvents.length;
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progress <= 0 || progress >= 1) {
      setActiveImageIndex(null);
      return;
    }

    const index = Math.floor(progress * timelineEvents.length);
    const eventProgress = (progress - index * eventDuration) / eventDuration;

    setActiveImageIndex(eventProgress < 0.9 ? index : null);
  });

  const imageScale = useTransform(
    scrollYProgress,
    [
      0,
      eventDuration * 0.5,
      1 - eventDuration * 0.3,
      1 - eventDuration * 0.1,
      1,
    ],
    [0.9, 1, 1, 0.9, 0.9],
  );

  return (
    <section
      id="timeline"
      ref={sectionRef}
      style={{ height: `${(timelineEvents.length + 1) * 100}vh` }}
    >
      <motion.div
        className="sticky top-0 grid h-screen grid-cols-2 items-center"
        style={{ opacity: timelineOpacity }}
      >
        <motion.div
          className="relative h-screen w-full"
          style={{ scale: imageScale }}
        >
          {timelineEvents.map((event, index) => (
            <FadingTimelineImage
              key={event.image.src}
              image={event.image}
              index={index}
              total={timelineEvents.length}
              scrollYProgress={scrollYProgress}
              active={index === activeImageIndex}
            />
          ))}
        </motion.div>
        <div className="relative h-full overflow-hidden">
          <TimelineProgress
            total={timelineEvents.length}
            scrollYProgress={scrollYProgress}
          />
          {timelineEvents.map((event, index) => (
            <ScrollingTimelineEvent
              key={index}
              event={event}
              index={index}
              total={timelineEvents.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};
