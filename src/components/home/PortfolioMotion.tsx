"use client";
import { useEffect, useRef, useState } from "react";
import { MotionLink as Link } from "../../app/RouteCurtain";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./Portfolio.module.css";
import { ArrowUpRight } from "lucide-react";

export default function PortfolioMotion({ current = "home" }: { current?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const update = () => setScrolled(scrollY > innerHeight * .35);
    update();
    window.addEventListener("scroll", update, { passive: true });
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = dialog.current?.closest("main")?.querySelector("#home");
      const portrait = hero?.querySelector("img");
      if (hero && portrait) {
        // Offset part of the normal scroll travel inside the clipped hero.
        gsap.fromTo(portrait, { yPercent: 0 }, {
          yPercent: 65,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      }
      const wheel = new Lenis({ content: document.body, anchors: true, lerp: 0.075, autoRaf: false });
      const advanceScroll = (seconds: number) => wheel.raf(seconds * 1000);
      gsap.ticker.add(advanceScroll);
      wheel.on("scroll", ScrollTrigger.update);
      const observer = new MutationObserver(() => dialog.current?.open ? wheel.stop() : wheel.start());
      if (dialog.current) observer.observe(dialog.current, { attributes: true, attributeFilter: ["open"] });
      const slide = hero ? gsap.fromTo("[data-marquee]", { xPercent: 0 }, { xPercent: -50, duration: 19, ease: "none", repeat: -1, onReverseComplete(this: gsap.core.Tween) { this.totalTime(this.rawTime() + this.duration() * 100); } }) : null;
      const easeSpeed = slide && gsap.quickTo(slide, "timeScale", { duration: 0.4, ease: "power3.out" });
      wheel.on("scroll", ({ direction, scroll, velocity }) => {
        if (direction) easeSpeed?.(direction * (1 + Math.min(Math.abs(velocity) * .02, 1)));
        const footer = dialog.current?.closest("main")?.querySelector<HTMLElement>("footer");
        if (footer) footer.style.setProperty("--curve", Math.max(0, Math.min(100, (footer.offsetTop - scroll) / innerHeight * 100)) + "px");
      });
      return () => { observer.disconnect(); gsap.ticker.remove(advanceScroll); wheel.destroy(); };
    });
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups = Array.from(dialog.current?.closest("main")?.querySelectorAll<HTMLElement>("a, button") ?? []).map(el => {
        // Keep the large row hit area stationary so the preview stays cursor-centred.
        const target = el.querySelector<HTMLElement>("[data-magnet-label]") ??
          (el.closest("#work") && !el.matches(".action") ? el.querySelector<HTMLElement>("span") : el);
        if (!target) return () => { };
        const limit = gsap.utils.clamp(-13, 13);
        const x = gsap.quickTo(target, "x", { duration: .45, ease: "power3.out" });
        const y = gsap.quickTo(target, "y", { duration: .45, ease: "power3.out" });
        const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); x(limit((e.clientX - b.left - b.width / 2) * .24)); y(limit((e.clientY - b.top - b.height / 2) * .24)); };
        const reset = () => { x(0); y(0); };
        el.addEventListener("pointermove", move); el.addEventListener("pointerleave", reset);
        return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", reset); };
      });
      return () => cleanups.forEach(fn => fn());
    });
    const actions = dialog.current?.closest("main")?.querySelectorAll<HTMLElement>(".action") ?? [];
    const controller = new AbortController();
    for (const action of actions) {
      // Enable the exit transition only after the first interaction.
      const arm = () => { action.dataset.visited = "true"; };
      action.addEventListener("pointerenter", arm, { signal: controller.signal });
      action.addEventListener("focus", arm, { signal: controller.signal });
    }
    return () => { controller.abort(); media.revert(); window.removeEventListener("scroll", update); };
  }, []);
  function close() {
    const panel = dialog.current;
    if (!panel?.open || panel.dataset.closing) return;
    panel.dataset.closing = "true";
    const finish = () => {
      panel.close(); delete panel.dataset.closing; setOpen(false);
    };
    const exit = panel.querySelector("aside")?.getAnimations()
      .find(animation => (animation as CSSTransition).transitionProperty === "clip-path");
    if (exit) exit.finished.then(finish, finish);
    else finish();
  }
  const bars = <span className={s.bars} aria-hidden="true"><i /><i /></span>;
  return <>
    <button type="button" className={`action ${s.menu}`} data-show={scrolled} aria-label="Open navigation" aria-expanded={open} aria-controls="site-menu" onClick={() => { dialog.current?.showModal(); setOpen(true); }}>{bars}</button>
    <dialog id="site-menu" ref={dialog} className={s.drawer} aria-label="Navigation"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === dialog.current) close(); }}>
      <aside className={s.panel}>
        <div className={s.panelContent} data-lenis-prevent>
          <div>
            <p className={s.caption}>Navigation</p>
            <nav>{["Home", "Work", "About", "Contact"].map(label => {
              const href = label === "Home" ? "/" : "/" + label.toLowerCase();
              return <Link key={href} href={href} aria-current={current === label.toLowerCase() ? "page" : undefined} onClick={() => close()}>
                <span data-magnet-label>{label}</span>
              </Link>;
            })}</nav>
          </div>
          <div><p className={s.caption}>Socials</p><a className={s.social} href="https://www.linkedin.com/in/m-atta-ul-hasnain">LinkedIn
            <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </div>
      </aside>
      <button autoFocus type="button" className={`action ${s.close}`} aria-label="Close navigation" onClick={() => close()}>{bars}</button>
    </dialog>
  </>;
}
