import type { Lang } from "../i18n/ui";

export type VideoProvider = "file" | "youtube";

export interface VideoCaptionTrack {
  src: string;
  srcLang: string;
  label: string;
  default?: boolean;
}

export interface VideoItem {
  id: "product" | "team";
  provider: VideoProvider;
  source: string;
  /** Optional WebM (VP9) version, offered before the MP4. */
  webmSource?: string;
  poster?: string;
  title: string;
  description: string;
  duration?: string;
  captions: VideoCaptionTrack[];
  externalUrl?: string;
  temporary?: boolean;
}

// YouTube video ID; VideoPlayer builds the youtube-nocookie embed from it.
const PRODUCT_VIDEO_ID = "zkeh8xSg6a8";

export const getProductVideo = (lang: Lang): VideoItem => ({
  id: "product",
  provider: "youtube",
  source: PRODUCT_VIDEO_ID,
  title:
    lang === "es"
      ? "Presentación del producto Alivia"
      : "Alivia product presentation",
  description:
    lang === "es"
      ? "Recorrido por el dispositivo Alivia y los módulos que permiten controlar la luz, la puerta y la ventana por voz."
      : "A walkthrough of the Alivia device and the modules that enable voice control of lights, doors, and windows.",
  // Captions are served by YouTube's player; the transcript section covers the spoken content.
  captions: [],
  externalUrl: `https://youtu.be/${PRODUCT_VIDEO_ID}`,
});

export const getTeamVideo = (lang: Lang): VideoItem => ({
  id: "team",
  provider: "youtube",
  source: "https://www.youtube.com/embed/VIDEO_ID_HERE?autoplay=1",
  title:
    lang === "es" ? "Presentación del equipo" : "Team presentation",
  description:
    lang === "es"
      ? "Conoce al equipo responsable del desarrollo de Alivia."
      : "Meet the team behind Alivia.",
  captions: [],
  externalUrl: `https://www.youtube.com/embed/VIDEO_ID_HERE?autoplay=1`,
  temporary: true,
});
