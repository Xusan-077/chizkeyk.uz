"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";
import { useI18n } from "@/i18n/client";
import { SITE } from "@/data/site";

export const INTRO_KEY = "chizkeyk-intro-seen";
const SHOW_MS = 2800; // logo + description on screen
const LEAVE_MS = 900; // blur-out into the site

/**
 * Full-screen intro shown once per browser session (~3.7s).
 * Server-rendered so it covers the page from the first paint; an inline script in the
 * layout hides it before hydration for visitors who already saw it this session.
 */
export function IntroSplash() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<"show" | "leave" | "done">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {}
    // Already seen: the inline script set `hidden` before hydration, nothing to animate.
    if (seen) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leaveAt = setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
      setPhase("leave");
    }, reduce ? 900 : SHOW_MS);
    const doneAt = setTimeout(() => setPhase("done"), (reduce ? 900 : SHOW_MS) + LEAVE_MS);
    return () => {
      clearTimeout(leaveAt);
      clearTimeout(doneAt);
    };
  }, []);

  if (phase === "done") return null;
  const leaving = phase === "leave";

  const skip = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    setPhase((p) => (p === "show" ? "leave" : p));
  };

  return (
    <div
      id="intro"
      aria-hidden
      onClick={skip}
      data-phase={phase}
      suppressHydrationWarning
      style={{
        // Frosted layer: white + 24px blur → clear, so the site sharpens into view.
        backgroundColor: leaving ? "rgb(255 255 255 / 0)" : "rgb(255 255 255 / 1)",
        backdropFilter: leaving ? "blur(0px)" : "blur(24px)",
        WebkitBackdropFilter: leaving ? "blur(0px)" : "blur(24px)",
        transition: `background-color ${LEAVE_MS}ms cubic-bezier(0.65,0,0.35,1), backdrop-filter ${LEAVE_MS}ms cubic-bezier(0.65,0,0.35,1), -webkit-backdrop-filter ${LEAVE_MS}ms cubic-bezier(0.65,0,0.35,1)`,
      }}
      className="intro fixed inset-0 z-[200] grid cursor-pointer place-items-center px-6"
    >
      <div className="intro-content flex flex-col items-center text-center">
        <span className="intro-logo">
          <LogoMark className="size-28 sm:size-36" />
        </span>
        <p className="intro-word mt-7 font-display text-5xl font-semibold tracking-tight text-choco sm:text-7xl">
          Chizkeyk<span className="text-berry">.uz</span>
        </p>
        <p className="intro-desc mt-4 max-w-md text-base text-choco-soft sm:text-lg">{t.common.tagline}</p>
        <p className="intro-desc mt-1 text-sm text-choco-soft/70">
          {t.common.city} • {SITE.hours.open}–{SITE.hours.close}
        </p>
        <span className="intro-bar mt-9 block h-[3px] w-40 overflow-hidden rounded-full bg-choco/10">
          <span className="block h-full w-full origin-left rounded-full bg-gold" />
        </span>
      </div>
    </div>
  );
}

/** Runs before hydration: hide the intro right away if it was already shown this session. */
export const introScript = `try{if(sessionStorage.getItem("${INTRO_KEY}")==="1"){var e=document.getElementById("intro");e&&e.setAttribute("hidden","")}}catch(e){}`;
