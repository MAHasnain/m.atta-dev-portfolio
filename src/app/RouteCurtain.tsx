"use client";
import { useLayoutEffect, useRef } from "react";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { usePathname, useRouter } from "next/navigation";
import { projects } from "../data/projects";
import hero from "../components/home/HomeHero.module.css";

const greetings = [["hi", "नमस्ते."], ["fr", "Bonjour."], ["es", "Hola."], ["ar", "مرحبا."], ["tr", "Merhaba."], ["en", "Hi."], ["ar", "السلام عليكم."]];

function pageTitle(path: string) {
    const slug = path.split("/").filter(Boolean).pop() || "home";
    return projects.find(project => project.slug === slug)?.name ?? slug[0].toUpperCase() + slug.slice(1);
}

export function MotionLink(props: ComponentProps<typeof NextLink>) {
    const router = useRouter();
    return <NextLink {...props} onNavigate={event => {
        const href = String(props.href);
        if (href === location.pathname || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        event.preventDefault();
        if (document.querySelector("[data-covering]")) return;
        const cover = document.createElement("div");
        cover.className = "route-cover";
        cover.dataset.covering = href;
        cover.setAttribute("aria-hidden", "true");
        cover.textContent = "• " + pageTitle(href);
        document.body.append(cover);
        // A native modal sits above the document. Release it before the wipe.
        document.querySelector<HTMLDialogElement>("dialog[open]")?.close();
        const safety = window.setTimeout(() => {
            if (cover.isConnected) location.assign(href);
        }, 8000);
        cover.addEventListener("finished", () => clearTimeout(safety), { once: true });
        cover.animate([
            { transform: "translateY(105%)", borderRadius: "50% 50% 0 0 / 12% 12% 0 0" },
            { transform: "translateY(0)", borderRadius: "0" }
        ], { duration: 360, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" }).finished.then(() => {
            if (cover.isConnected) router.push(href);
        }).catch(() => { });
    }} />;
}

export default function RouteCurtain() {
    const path = usePathname();
    const previous = useRef<string | null>(null);
    const layer = useRef<HTMLDivElement>(null);
    useLayoutEffect(() => {
        const cover = document.querySelector("[data-covering]");
        if (cover) {
            cover.dispatchEvent(new Event("finished"));
            cover.remove();
        }
        if (path === "/" && previous.current && previous.current !== "/") {
            layer.current?.setAttribute("data-return", "true");
        }
        previous.current = path;
    }, [path]);
    const title = pageTitle(path);
    return <div key={path} ref={layer} className={path === "/" ? hero.intro + " route-home" : "route-layer"} aria-hidden="true">
        {path === "/" && greetings.map(([lang, word], i) => <span lang={lang} key={word} style={{ animationDelay: i * .15 + "s" }}><b>•</b><bdi>{word}</bdi></span>)}
        <strong className="route-label">• {title}</strong>
    </div>;
}
