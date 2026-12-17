"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { RedEnding } from "@/components/RedEnding";
import { companies, type Company } from "@/data/experience";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Must match the scroll-mode media query for `.company-*` in globals.css. */
const SCROLL_MODE = "(prefers-reduced-motion: no-preference) and (min-height: 420px)";
/** Scroll time a card stays open before and after its midpoint, where moving to the next card takes 1. */
const HOLD = 0.3;

const clamp = gsap.utils.clamp(0, 1);

/** Layout values for a card `distance` places from the center: negative is left, positive is right. */
function cardVars(distance: number) {
  const away = Math.abs(distance);
  const near = clamp(1 - away / 0.85);
  const open = near * near * (3 - 2 * near);
  return { distance, open, visible: clamp(2.1 - away) };
}

function cardStyle(distance: number) {
  const { open, visible } = cardVars(distance);
  return { "--d": distance, "--open": open, "--visible": visible } as CSSProperties;
}

export function Experience() {
  const root = useRef<HTMLElement>(null);
  const goTo = useRef<(index: number) => void>(() => {});

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const media = gsap.matchMedia();
      media.add(SCROLL_MODE, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".company-card", section);
        const page = document.documentElement;
        const state = { position: 0 };

        const render = () => {
          cards.forEach((card, index) => {
            const { distance, open, visible } = cardVars(index - state.position);
            card.style.setProperty("--d", distance.toFixed(4));
            card.style.setProperty("--open", open.toFixed(4));
            card.style.setProperty("--visible", visible.toFixed(3));
            card.classList.toggle("is-open", open > 0.9);
            // No filter at all once open, so the text stays sharp.
            card.style.filter = open > 0.98 ? "none" : `blur(${((1 - open) * 7).toFixed(2)}px)`;
          });
        };

        // The page uses smooth scrolling in CSS, which would fight the snap animation.
        const releaseScroll = () => {
          page.style.scrollBehavior = "";
        };

        const timeline = gsap.timeline({
          onUpdate: render,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            snap: {
              snapTo: "labels",
              delay: 0.12,
              duration: { min: 0.2, max: 0.6 },
              ease: "power2.inOut",
              onStart: () => {
                page.style.scrollBehavior = "auto";
              },
              onInterrupt: releaseScroll,
              onComplete: releaseScroll,
            },
          },
        });

        cards.forEach((_, index) => {
          if (index > 0) {
            timeline
              .to(state, { position: index, duration: 1, ease: "power1.inOut" })
              .to({}, { duration: HOLD });
          }
          timeline.addLabel(`card-${index}`);
          if (index < cards.length - 1) timeline.to({}, { duration: HOLD });
        });

        goTo.current = (index) => {
          const trigger = timeline.scrollTrigger;
          if (!trigger || Math.round(state.position) === index) return;
          window.scrollTo({ top: trigger.labelToScroll(`card-${index}`), behavior: "smooth" });
        };

        render();

        // Content above can change height after load, which moves the start position.
        let height = document.body.offsetHeight;
        const resize = new ResizeObserver(() => {
          if (document.body.offsetHeight === height) return;
          height = document.body.offsetHeight;
          ScrollTrigger.refresh();
        });
        resize.observe(document.body);

        return () => {
          resize.disconnect();
          releaseScroll();
          goTo.current = () => {};
          cards.forEach((card) => {
            card.style.filter = "";
          });
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="experience"
      aria-labelledby="experience-title"
      className="company-section relative"
      style={{ "--count": companies.length } as CSSProperties}
    >
      <div className="company-stage">
        <div className="pointer-events-none absolute inset-0 bg-svg-grid opacity-70" />

        <header className="reveal relative px-5 text-center sm:px-6">
          <h2
            id="experience-title"
            className="company-title text-balance font-display text-[clamp(2.1rem,4.8vw,3.6rem)] font-medium leading-[1.02] tracking-tight"
          >
            <RedEnding text="Companies I build with." />
          </h2>
          <p className="company-intro mx-auto mt-3 max-w-4xl text-balance leading-relaxed text-ink/70 md:mt-5 md:text-lg">
            I work with five companies as an AI engineer, technical lead, mentor, and developer.
          </p>
        </header>

        <ul className="company-track">
          {companies.map((company, index) => (
            <CompanyCard
              key={company.slug}
              company={company}
              style={cardStyle(index)}
              onReach={() => goTo.current(index)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function CompanyCard({
  company,
  style,
  onReach,
}: {
  company: Company;
  style: CSSProperties;
  /** Called when the card is clicked, or reached with the keyboard, so it can be brought to the center. */
  onReach: () => void;
}) {
  const { name, role, about, work, url, domain, logo, accent } = company;

  return (
    <li className="company-card" style={style} onClick={onReach} onFocus={onReach}>
      <div className="company-sheet" />

      <div className="company-tile">
        <div className="company-logo" style={{ backgroundColor: logo.panel }}>
          <Image
            src={logo.src}
            alt={`${name} logo`}
            width={logo.width}
            height={logo.height}
            sizes="320px"
            className="h-auto"
            style={{ width: `${logo.share}%` }}
          />
        </div>
      </div>

      <div className="company-detail">
        <p className="flex items-center gap-2 text-sm font-medium text-ink/80 min-[900px]:text-[0.9375rem]">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
          {role}
        </p>
        <h3 className="company-name mt-2 font-display text-[1.6rem] font-medium leading-tight tracking-[-0.03em] min-[900px]:mt-3 min-[900px]:text-[clamp(2rem,2.9vw,2.35rem)]">
          {name}
        </h3>
        <p className="company-about mt-2 text-pretty text-[0.9375rem] leading-relaxed text-ink/70 min-[900px]:mt-4 min-[900px]:text-lg">{about}</p>
        <p className="company-work mt-5 hidden text-pretty border-t border-ink/10 pt-5 font-medium leading-relaxed text-ink min-[900px]:block">{work}</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-[#fff] transition-colors duration-300 hover:bg-[#E10600] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <span className="sr-only">Visit {name}: </span>
          {domain}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </li>
  );
}
