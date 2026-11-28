"use client";

import { useRef, useState } from "react";
import { MotionLink as Link } from "@/app/RouteCurtain";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/projects";
import styles from "./SelectedWork.module.css";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(useGSAP);

const featured = ["edms", "envision-consulting", "malik-brand-zone", "ms-crown-stitch"]
  .flatMap(slug => projects.filter(project => project.slug === slug));

function Wordmark({ project }: { project: typeof projects[number] }) {
  return <div className="work-art" data-project={project.slug} aria-hidden="true"
    style={{ height: "100%", alignItems: "end", paddingBottom: "12%" }}>
    <span>{project.name}</span>
  </div>;
}

export default function SelectedWork() {
  const section = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (min-width: 840px) and (prefers-reduced-motion: no-preference)", () => {
      const box = preview.current!;
      const root = section.current!;
      gsap.set(box, { xPercent: -50, yPercent: -50, transformOrigin: "center" });
      const setX = gsap.quickSetter(box, "x", "px");
      const setY = gsap.quickSetter(box, "y", "px");
      const reveal = gsap.fromTo(box,
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.24, ease: "power3.out", paused: true },
      );

      function move(event: PointerEvent) {
        setX(event.clientX);
        setY(event.clientY);
        reveal.play();
      }
      function hide() { reveal.reverse(); }
      root.addEventListener("pointerenter", move);
      root.addEventListener("pointermove", move);
      root.addEventListener("pointerleave", hide);
      window.addEventListener("scroll", hide, { passive: true });
      return () => {
        root.removeEventListener("pointerenter", move);
        root.removeEventListener("pointermove", move);
        root.removeEventListener("pointerleave", hide);
        window.removeEventListener("scroll", hide);
      };
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section className={styles.section} aria-labelledby="selected-work">
      <h2 id="selected-work">Selected work</h2>
      <nav ref={section} aria-label="Selected projects">
        {featured.map((project, index) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className={styles.row}
            onPointerEnter={() => setActive(index)}>
            {project.image ? <Image className={styles.thumb} src={project.image} alt={project.alt ?? ""} width={600} height={300} />
              : <div className={styles.thumb}><Wordmark project={project} /></div>}
            <span className={styles.name}>{project.name}</span>
            <span className={styles.type}>{project.type}</span>
            <span aria-hidden="true"><ArrowUpRight /></span>
          </Link>
        ))}
      </nav>
      <div ref={preview} className={styles.preview} aria-hidden="true">
        <div className={styles.track} style={{ transform: "translateY(-" + active * 100 + "%)" }}>
          {featured.map(project => <div key={project.slug}>{project.image
            ? <Image src={project.image} alt="" fill sizes="(min-width: 1700px) 544px, 32vw" />
            : <Wordmark project={project} />}</div>)}
        </div>
        <span className={styles.view}>View</span>
      </div>
    </section>
  );
}
