"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
  The scroll story, in one orchestrator. Sections stay server components;
  every effect hangs off a data attribute. All of it lives inside
  gsap.matchMedia — reduced-motion visitors get the static page plus the
  CSS fallbacks, untouched.

  Chapters:
    hero continuity dot → heritage draw + counters → conveyor →
    process line (pouch travels, vignettes play, truck leaves) →
    contract package build → trust stamps.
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

        /* ---- Reading-progress hairline ---- */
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

        /* ---- Header: retreat down, return up ---- */
        const header = document.querySelector<HTMLElement>("[data-site-header]");
        if (header) {
          ScrollTrigger.create({
            start: "top top",
            end: "max",
            onUpdate(self) {
              const menuOpen = header.querySelector('[aria-expanded="true"]');
              if (self.direction === 1 && self.scroll() > 480 && !menuOpen) {
                header.classList.add("header-hidden");
              } else {
                header.classList.remove("header-hidden");
              }
            },
          });
        }

        /* ---- Magnetic buttons ---- */
        document.querySelectorAll<HTMLElement>(".btn-magnetic").forEach((btn) => {
          const move = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            gsap.to(btn, {
              x: dx * 0.14,
              y: dy * 0.22,
              duration: 0.4,
              ease: "power3.out",
            });
          };
          const leave = () =>
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
          btn.addEventListener("pointermove", move);
          btn.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            btn.removeEventListener("pointermove", move);
            btn.removeEventListener("pointerleave", leave);
          });
        });

        /* ---- Counters ---- */
        document
          .querySelectorAll<HTMLElement>("[data-count-to]")
          .forEach((el) => {
            const to = parseFloat(el.dataset.countTo ?? "0");
            const suffix = el.dataset.countSuffix ?? "";
            const state = { n: 0 };
            gsap.to(state, {
              n: to,
              duration: 1.4,
              ease: "power2.out",
              snap: { n: 1 },
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
              onUpdate() {
                el.textContent = `${state.n}${suffix}`;
              },
            });
          });

        /* ---- Industries marquee: velocity-reactive belt ---- */
        const track = document.querySelector<HTMLElement>("[data-fx-marquee]");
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
        }

        /* ---- Image parallax inside masks ---- */
        document
          .querySelectorAll<HTMLElement>("[data-fx-parallax]")
          .forEach((img) => {
            gsap.set(img, { scale: 1.12 });
            gsap.fromTo(
              img,
              { yPercent: -5 },
              {
                yPercent: 5,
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

        /* ---- Transition: the last sprinkle rides into Chapter 2 ---- */
        const dot = document.querySelector<HTMLElement>("[data-continuity-dot]");
        const heroStage = document.querySelector<HTMLElement>(".hero-stage");
        if (dot && heroStage) {
          gsap.fromTo(
            dot,
            { autoAlpha: 0, y: 0 },
            {
              autoAlpha: 1,
              y: 220,
              ease: "none",
              scrollTrigger: {
                trigger: heroStage,
                start: "bottom 85%",
                end: "bottom 25%",
                scrub: 0.4,
              },
            },
          );
          gsap.to(dot, {
            autoAlpha: 0,
            scrollTrigger: {
              trigger: heroStage,
              start: "bottom 24%",
              end: "bottom 5%",
              scrub: true,
            },
          });
        }

        /* ---- Chapter 2: heritage draws itself ---- */
        const timeline = document.querySelector<HTMLElement>("[data-fx-timeline]");
        if (timeline) {
          timeline.classList.add("js-timeline");
          const chapters = gsap.utils.toArray<HTMLElement>(
            timeline.querySelectorAll(".chapter"),
          );
          const draw = timeline.querySelector<HTMLElement>(".timeline-draw");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: timeline,
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          });
          if (draw) tl.to(draw, { scaleX: 1, ease: "none", duration: 1 }, 0);
          else tl.to({}, { duration: 1 });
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

        /* ---- Chapter 3: conveyor — belt runs, cards ride in ---- */
        const beltLine = document.querySelector<HTMLElement>("[data-fx-belt]");
        if (beltLine) {
          gsap.to(beltLine, {
            backgroundPositionX: "-=520px",
            ease: "none",
            duration: 26,
            repeat: -1,
          });
        }
        const conveyor = document.querySelector<HTMLElement>("[data-fx-conveyor]");
        if (conveyor) {
          gsap.fromTo(
            conveyor.children,
            { x: 90 },
            {
              x: 0,
              ease: "power1.out",
              stagger: 0.12,
              scrollTrigger: {
                trigger: conveyor,
                start: "top 88%",
                end: "top 45%",
                scrub: 0.5,
              },
            },
          );
        }

        /* ---- Chapter 5: walk the line ---- */
        const processSection =
          document.querySelector<HTMLElement>("[data-fx-process]");
        if (processSection) {
          const path =
            processSection.querySelector<SVGPathElement>(".process-path");
          const rail = processSection.querySelector<HTMLElement>(".process-rail");
          const pouch = processSection.querySelector<HTMLElement>(".travel-pouch");
          const ol = processSection.querySelector<HTMLElement>("ol");
          const stations = gsap.utils.toArray<HTMLElement>(
            processSection.querySelectorAll(".station"),
          );

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: desktop
              ? {
                  trigger: processSection,
                  start: "top top",
                  end: "+=1800",
                  pin: true,
                  scrub: 0.5,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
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

          /* the pouch travels dot to dot */
          if (pouch && ol && desktop) {
            const dotX = (i: number) => {
              const d = stations[i]?.querySelector(".station-dot");
              if (!d) return 0;
              return (
                d.getBoundingClientRect().left -
                ol.getBoundingClientRect().left -
                6
              );
            };
            gsap.set(pouch, { autoAlpha: 0 });
            tl.to(pouch, { autoAlpha: 1, duration: 0.04 }, 0);
            for (let i = 1; i < stations.length; i++) {
              tl.to(
                pouch,
                { x: () => dotX(i), duration: 0.9 / (stations.length - 1) },
                (i - 1) * (0.9 / (stations.length - 1)) + 0.04,
              );
            }
            gsap.set(pouch, { x: () => dotX(0) });
          }

          /* stations light up; each vignette plays its beat */
          const seg = 0.9 / stations.length;
          stations.forEach((station, i) => {
            const at = i * seg;
            tl.fromTo(
              station,
              { autoAlpha: 0.25, y: desktop ? 20 : 12 },
              { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out" },
              at,
            );
            tl.add(() => {
              station.classList.toggle(
                "is-active",
                (tl.scrollTrigger?.progress ?? 0) >= at,
              );
            }, at + 0.01);

            const beat = { pos: at + 0.03, dur: seg * 0.8 };
            const bags = station.querySelectorAll(".vg-bag");
            if (bags.length) {
              tl.fromTo(
                bags,
                { scale: 0.5, transformOrigin: "50% 100%" },
                { scale: 1, duration: beat.dur / 2, ease: "back.out(2)", stagger: 0.04 },
                beat.pos,
              );
            }
            const spin = station.querySelectorAll(".vg-spin:not(.vg-wheel)");
            if (spin.length) {
              tl.to(spin, { rotation: 540, duration: beat.dur }, beat.pos);
            }
            const bubbles = station.querySelectorAll(".vg-bubble");
            if (bubbles.length) {
              tl.fromTo(
                bubbles,
                { y: 6, autoAlpha: 0 },
                { y: -10, autoAlpha: 1, duration: beat.dur, stagger: 0.05 },
                beat.pos,
              );
            }
            const seal = station.querySelectorAll(".vg-seal");
            if (seal.length) {
              tl.fromTo(
                seal,
                { scaleX: 0, transformOrigin: "0 50%" },
                { scaleX: 1, duration: beat.dur / 2 },
                beat.pos,
              );
            }
          });

          /* transition out: the truck drives off toward Chapter 6 */
          const truck = processSection.querySelector(".vg-truck");
          const wheels = processSection.querySelectorAll(".vg-wheel");
          if (truck) {
            tl.to(truck, { x: 180, duration: 0.1, ease: "power1.in" }, 0.92);
            tl.to(wheels, { rotation: 720, duration: 0.1 }, 0.92);
          }
        }

        /* ---- Chapter 6: the package becomes a brand ---- */
        const contract = document.querySelector<HTMLElement>("[data-fx-contract]");
        if (contract) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: contract,
              start: "top 65%",
              end: "top 15%",
              scrub: 0.5,
            },
          });
          tl.fromTo(
            contract.querySelector(".pkg-label"),
            { autoAlpha: 0, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.3 },
          )
            .fromTo(
              contract.querySelector(".pkg-fill-rect"),
              { scaleY: 0 },
              { scaleY: 1, duration: 0.4 },
              0.25,
            )
            .fromTo(
              contract.querySelector(".pkg-check"),
              { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" },
              { autoAlpha: 1, scale: 1, duration: 0.25, ease: "back.out(2.5)" },
              0.7,
            );
        }

        /* ---- Chapter 7: stamps press in ---- */
        ScrollTrigger.batch("[data-fx-stamp]", {
          start: "top 85%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { autoAlpha: 0, scale: 0.75, rotation: -6 },
              {
                autoAlpha: 1,
                scale: 1,
                rotation: 0,
                duration: 0.55,
                ease: "back.out(1.8)",
                stagger: 0.12,
              },
            ),
        });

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
