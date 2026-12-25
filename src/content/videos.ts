import data from "./videos.json";
import { person, SITE } from "./site";

/** Shorts on Klim's YouTube channel, by YouTube id. The transcripts are his spoken words, so don't edit them for style. */
export type Video = { title: string; description: string; published: string; seconds: number; transcript: string[] };
const videos: Record<string, Video> = data;

export function findVideo(id: string): Video {
  const video = videos[id];
  if (!video) throw new Error(`Add ${id} to src/content/videos.json`);
  return video;
}
export const posterOf = (id: string) => `/magazine/video/${id}.jpg`;
export const watchUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;
/** The no-cookie player, opened only after the reader presses play. */
export const embedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;

export function videoSchema(id: string, page: string) {
  const video = findVideo(id);
  return {
    "@type": "VideoObject", "@id": `${page}#video`, name: video.title, description: video.description,
    thumbnailUrl: [SITE + posterOf(id)], uploadDate: video.published, duration: `PT${video.seconds}S`,
    embedUrl: embedUrl(id), url: watchUrl(id), transcript: video.transcript.join(" "), inLanguage: "en",
    creator: { "@id": person["@id"] },
  };
}
