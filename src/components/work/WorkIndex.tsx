"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { MotionLink as Link } from "../../app/RouteCurtain";
import { projects } from "../../data/projects";

type Project = typeof projects[number];
const filters = ["All", "Design", "Development"] as const;
type Filter = typeof filters[number];

function matches(project: Project, filter: Filter) {
    return !project.archived && (filter !== "Design" || project.design);
}

const archive = projects.filter(project => project.archived);

function Cover({ project }: { project: Project }) {
    return <div className="work-art" data-project={project.slug} aria-hidden="true">
        {project.image
            ? <Image src={project.image} alt="" fill sizes="(max-width:700px) 88vw, 42vw" />
            : <span>{project.name}</span>}
    </div>;
}

export default function WorkIndex({ archived = false }: { archived?: boolean }) {
    const [filter, setFilter] = useState<Filter>("All");
    const [layout, setLayout] = useState<"list" | "grid">("list");
    const [active, setActive] = useState<Project>(projects[0]);
    const [showCursor, setShowCursor] = useState(false);
    const cursor = useRef<HTMLDivElement>(null);
    const pointer = useRef<{ x: number; y: number } | null>(null);
    const visible = archived ? archive : projects.filter(project => matches(project, filter));

    useEffect(() => {
        const hide = () => { pointer.current = null; setShowCursor(false); };
        const refresh = () => {
            if (!pointer.current) return;
            const { x, y } = pointer.current;
            const entry = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-work-slug]");
            const project = projects.find(item => item.slug === entry?.dataset.workSlug);
            if (project) { setActive(project); setShowCursor(true); }
            else setShowCursor(false);
        };
        window.addEventListener("scroll", refresh, { passive: true });
        window.addEventListener("blur", hide);
        return () => {
            window.removeEventListener("scroll", refresh);
            window.removeEventListener("blur", hide);
        };
    }, []);

    function follow(event: PointerEvent<HTMLAnchorElement>, project: Project) {
        if (event.pointerType === "touch" || !cursor.current ||
            !window.matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
        pointer.current = { x: event.clientX, y: event.clientY };
        cursor.current.style.left = event.clientX + "px";
        cursor.current.style.top = event.clientY + "px";
        setActive(project);
        setShowCursor(true);
    }

    function renderEntry(project: Project) {
        return <Link className="work-entry" data-work-slug={project.slug} key={project.slug} href={'/work/' + project.slug}
            onPointerEnter={e => follow(e, project)} onPointerMove={e => follow(e, project)}
            onPointerLeave={() => { pointer.current = null; setShowCursor(false); }} onClick={() => setShowCursor(false)}>
            {layout === "grid" && <Cover project={project} />}
            <strong data-magnet-label>{project.name}</strong><span>{project.type}</span>
            <span>{project.design ? "Design & Development" : "Development"}</span>
        </Link>;
    }

    return <section className="work-index" aria-labelledby="work-title">
        <h1 id="work-title">{archived ? "Project archive." : <>Designing and building<br />digital products.</>}</h1>
        <div className="work-toolbar">
            {archived ? <Link href="/work" className="action pill">Back to work</Link> : <div role="group" aria-label="Filter projects">{filters.map(item =>
                <button key={item} className="action pill" aria-pressed={filter === item}
                    onClick={() => { setShowCursor(false); setFilter(item); }}>
                    {item}{item !== "All" && <sup>{projects.filter(p => matches(p, item)).length}</sup>}
                </button>)}</div>}
            <div role="group" aria-label="Project layout">{(["list", "grid"] as const).map(mode =>
                <button key={mode} type="button" aria-label={mode + " layout"} aria-pressed={mode === layout}
                    className="action layout-control" onClick={() => { setShowCursor(false); setLayout(mode); }}>
                    <span className={'icon-' + mode} aria-hidden="true"><i /><i /><i /><i /></span>
                </button>)}</div>
        </div>
        <div className="work-results" data-layout={layout}>
            {layout === "list" && <div className="work-head" aria-hidden="true"><span>Project</span><span>Focus</span><span>Services</span></div>}
            {visible.map(renderEntry)}
        </div>
        {!archived && <div className="mt-12 flex justify-center">
            <Link href="/work/archive" className="action pill">Archive <sup className="ml-1">{archive.length}</sup></Link>
        </div>}
        <div ref={cursor} className="work-cursor" data-layout={layout} data-visible={showCursor} aria-hidden="true">
            {layout === "list" && <div className="work-film" style={{ transform: `translateY(-${Math.max(0, visible.indexOf(active)) * 100}%)` }}>
                {visible.map(project => <Cover key={project.slug} project={project} />)}
            </div>}
            <span className="work-view">View</span>
        </div>
    </section>;
}
