import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { MotionProvider } from "@chrishayuk/hause/components/Motion";
import { videoObjectLd } from "@chrishayuk/hause/seo";
import { ModePage } from "@/components/ModePage";
import { PublicationScreening } from "@/components/PublicationScreening";
import { PUBLICATION_FILM_RECORD } from "@/data/publication";
import film from "@/data/publication-film.json";
import { roomMetadata } from "@/rooms/RoomParts";
import { PerformanceStudy } from "@/studies/PerformanceStudies";

export const metadata = roomMetadata("performance");

export default function PerformancesPage() {
  return <>
    <JsonLd data={videoObjectLd({ citation: PUBLICATION_FILM_RECORD, pageUrl: "https://hause.design/performances", thumbnailUrl: film.poster, embedUrl: `https://www.youtube-nocookie.com/embed/${film.youtubeId}`, durationSeconds: film.duration })} />
    <ModePage mode="performance" demos={[
      { form: "Transformation", title: "Forms you watch.", text: "They move by themselves, then stop. Here, a pile of four words falls into order.", show: <PerformanceStudy name="Transformation" /> },
      { form: "Magnitude", title: "Feel how big it is.", text: "Each square is a hundred times bigger than the last. Watch the first one almost disappear.", show: <PerformanceStudy name="Magnitude" /> },
      { form: "Film", title: "Or play a real film.", text: "It doesn’t load until you press play. Pick a chapter, or a line of the words, to jump there.", show: <MotionProvider storageKey="hause-performance-film-motion"><PublicationScreening /></MotionProvider> },
    ]} />
  </>;
}
