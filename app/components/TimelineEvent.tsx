import { timelineSource } from "../../data";

export type EventItem = {
  title: string;
  date: string;
  description: string;
  chapter?: string;
  pages?: string;
};
export const TimelineEvent = ({ event }: { event: EventItem }) => {
  const citationParts = [
    timelineSource.author,
    timelineSource.year,
    event.chapter && `Chapter ${event.chapter}`,
    event.pages &&
      `${/[-–—,]/.test(event.pages) ? "pp." : "p."} ${event.pages}`,
  ].filter(Boolean);

  return (
    <div className="timeline-event">
      <h3 className="text-2xl font-bold">{event.title}</h3>
      <p className="text-sm text-gray-500">{event.date}</p>
      <p className="mt-2">{event.description}</p>
      <p className="mt-2 text-sm text-gray-600">({citationParts.join(", ")})</p>
    </div>
  );
};
