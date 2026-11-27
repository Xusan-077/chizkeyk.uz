"use client";

import { useEffect, useRef } from "react";
import { SITE } from "@/data/site";
import { useI18n } from "@/i18n/client";
import type { Locale } from "@/i18n/config";

/* Minimal typings for the parts of Yandex Maps JS API 2.1 used here. */
interface YMap {
  geoObjects: { add(obj: unknown): void };
  behaviors: { disable(name: string): void };
  destroy(): void;
}
interface YMaps {
  ready(cb: () => void): void;
  Map: new (el: HTMLElement, state: object, options?: object) => YMap;
  Placemark: new (coords: [number, number], props: object, options: object) => unknown;
}
declare global {
  interface Window {
    ymaps?: YMaps;
  }
}

const LANG: Record<Locale, string> = { uz: "uz_UZ", ru: "ru_RU", en: "en_US" };
const SCRIPT_ID = "yandex-maps-api";

/** Loads JS API 2.1 once. No API key needed for a map with placemarks (only geocoding/search need one). */
function loadYmaps(locale: Locale): Promise<YMaps> {
  if (window.ymaps) return Promise.resolve(window.ymaps);
  return new Promise((resolve, reject) => {
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = `https://api-maps.yandex.ru/2.1/?lang=${LANG[locale]}`;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => (window.ymaps ? resolve(window.ymaps) : reject(new Error("ymaps missing"))));
    script.addEventListener("error", () => reject(new Error("Yandex Maps failed to load")));
  });
}

export function YandexMap({ title, address }: { title: string; address: string }) {
  const { locale } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: YMap | null = null;
    let cancelled = false;
    const el = ref.current;
    if (!el) return;

    // Load only when the map scrolls near the viewport.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        loadYmaps(locale)
          .then((ymaps) =>
            ymaps.ready(() => {
              if (cancelled || !ref.current) return;
              const center: [number, number] = [SITE.geo.lat, SITE.geo.lng];
              map = new ymaps.Map(ref.current, { center, zoom: 17, controls: ["zoomControl", "fullscreenControl"] }, { suppressMapOpenBlock: true });
              map.behaviors.disable("scrollZoom"); // don't hijack page scrolling
              map.geoObjects.add(
                new ymaps.Placemark(
                  center,
                  { hintContent: SITE.name, balloonContentHeader: SITE.name, balloonContentBody: address },
                  {
                    iconLayout: "default#image",
                    iconImageHref: "/map-pin.svg",
                    iconImageSize: [56, 70],
                    iconImageOffset: [-28, -70], // tip of the pin sits on the point
                  },
                ),
              );
            }),
          )
          .catch(() => {
            /* map stays as the cream placeholder; "Open in Yandex Maps" link still works */
          });
      },
      { rootMargin: "300px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      map?.destroy();
    };
  }, [locale, address]);

  return <div ref={ref} role="region" aria-label={title} className="absolute inset-0" />;
}
