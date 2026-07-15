"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
  Single scroll-choreography orchestrator. Sections stay server components;
  effects attach to data attributes after hydration. Everything lives inside
  gsap.matchMedia, so reduced-motion users get the static page (plus the
  existing CSS fallbacks) untouched.
*/

gsap.registerPlugin(ScrollTrigger);

export default function ScrollFX() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOK: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
      },
      (context) => {
        const { motionOK, desktop } = context.conditions as {
          motionOK: boolean;
          desktop: boolean;
        };
        if (!motionOK) return;
        const cleanups: Array<() => void> = [];

        /* --- Reading-progress hairline under the header --- */
        const progress = document.querySelector<HTMLElement>(
          "[data-scroll-progress]",
        );
        if (progress) {
          gsap.to(progress, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.4 },
          });
        }

        /* --- Header: retreat on scroll down, return on scroll up --- */
        const header = document.querySelector<HTMLElement>(
          "[data-site-header]",
        );
        if (header) {
          ScrollTrigger.create({
            start: "top top",
            end: "max",
            onUpdate(self) {
              const menuOpen = header.querySelector(
                '[aria-expanded="true"]',
              );
              if (self.direction === 1 && self.scroll() > 480 && !menuOpen) {
                header.classList.add("header-hidden");
              } else {
                header.classList.remove("header-hidden");
              }
            },
          });
        }

        /* --- Industries marquee: scroll velocity feeds the belt speed --- */
        const track = document.querySelector<HTMLElement>(
          "[data-fx-marquee]",
        );
        if (track) {
          track.style.animation = "none";
          const belt = gsap.to(track, {
            xPercent: -50,
            ease: "none",
            duration: 42,
            repeat: -1,
          });
          let target = 1;
          ScrollTrigger.create({
            onUpdate(self) {
              target = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 3.2);
            },
          });
          const settle = () => {
            target += (1 - target) * 0.03;
            belt.timeScale(belt.timeScale() + (target - belt.timeScale()) * 0.1);
          };
          gsap.ticker.add(settle);
          cleanups.push(() => gsap.ticker.remove(settle));
          ScrollTrigger.create({
            trigger: track.parentElement,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? belt.play() : belt.pause()),
          });
        }

        /* --- Category imagery: slow parallax drift inside its mask --- */
        document
          .querySelectorAll<HTMLElement>("[data-fx-parallax]")
          .forEach((img) => {
            gsap.set(img, { scale: 1.14 });
            gsap.fromTo(
              img,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: img.closest("article") ?? img,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

        /* --- Process line: the walk down the production line --- */
        const processSection =
          document.querySelector<HTMLElement>("[data-fx-process]");
        if (processSection) {
          const path =
            processSection.querySelector<SVGPathElement>(".process-path");
          const rail =
            processSection.querySelector<HTMLElement>(".process-rail");
          const stations = gsap.utils.toArray<HTMLElement>(
            processSection.querySelectorAll(".station"),
          );

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: desktop
              ? {
                  trigger: processSection,
                  start: "top top",
                  end: "+=1500",
                  pin: true,
                  scrub: 0.5,
                  anticipatePin: 1,
                }
              : {
                  trigger: processSection,
                  start: "top 72%",
                  end: "bottom 55%",
                  scrub: 0.5,
                },
          });

          if (path && desktop) {
            const len = path.getTotalLength();
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
            tl.to(path, { strokeDashoffset: 0, duration: 1 }, 0);
          }
          if (rail && !desktop) {
            tl.to(rail, { scaleY: 1, duration: 1 }, 0);
          }
          stations.forEach((station, i) => {
            const at = (i / stations.length) * 0.92;
            tl.fromTo(
              station,
              { autoAlpha: 0.25, y: desktop ? 20 : 12 },
              { autoAlpha: 1, y: 0, duration: 0.09, ease: "power2.out" },
              at,
            );
            tl.add(() => {
              station.classList.toggle(
                "is-active",
                (tl.scrollTrigger?.progress ?? 0) >= at,
              );
            }, at + 0.01);
          });
        }

        /* --- Heritage chapters: light up as the line draws across --- */
        const timeline = document.querySelector<HTMLElement>(
          "[data-fx-timeline]",
        );
        if (timeline) {
          timeline.classList.add("js-timeline");
          const chapters = gsap.utils.toArray<HTMLElement>(
            timeline.querySelectorAll(".chapter"),
          );
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: timeline,
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          });
          tl.to({}, { duration: 1 }); // spacer: callbacks below ride this scrub
          chapters.forEach((chapter, i) => {
            const at = (i / chapters.length) * 0.9;
            tl.add(() => {
              chapter.classList.toggle(
                "is-active",
                (tl.scrollTrigger?.progress ?? 0) >= at,
              );
            }, at + 0.02);
          });
        }

        return () => cleanups.forEach((fn) => fn());
      },
    );

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      mm.revert();
    };
  }, []);

  return null;
}
