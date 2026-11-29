import Contact from "@/components/contact/ContactPage";
import Work from "@/components/work/WorkIndex";
import Image from "next/image";
import { MotionLink as Link } from "../RouteCurtain";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import PortfolioMotion from "@/components/home/PortfolioMotion";
import Footer from "@/components/home/Footer";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";

type Props = { params: Promise<{ route: string[] }> };

export function generateStaticParams() {
    return [
        ...["work", "about", "contact"].map(page => ({ route: [page] })),
        { route: ["work", "archive"] },
        ...projects.map(project => ({ route: ["work", project.slug] })),
    ];
}

export async function generateMetadata({ params }: Props) {
    const { route } = await params;
    const label = route.join("/") === "work/archive" ? "Project archive" : route.length === 2 ? projects.find(p => p.slug === route[1])?.name : route[0];
    return { title: label ? label[0].toUpperCase() + label.slice(1) + " — M. Atta ul Hasnain" : "Page not found" };
}

function Header({ current }: { current: string }) {
    return <header className="inner-nav">
        <Link href="/" aria-label="M. Atta ul Hasnain, home" className="inner-credit"><b>©</b> <span><i>code by MAH</i><i>M. Atta ul Hasnain</i></span></Link>
        <nav aria-label="Portfolio">{["Work", "About", "Contact"].map(label => <Link key={label} href={"/" + label.toLowerCase()} aria-current={current === label.toLowerCase() ? "page" : undefined}>{label}</Link>)}</nav>
    </header>;
}

const services = [
    { title: "Internal software", description: "I build tools around the people using them. In EDMS, a reviewer can open a document, check its history and find the approval they’re responsible for.", project: "EDMS", slug: "edms" },
    { title: "E-commerce storefronts", description: "For Malik Brand Zone, I built a storefront where shoppers can check sizes and stock before ordering. The owner manages products, banners and orders from a phone.", project: "Malik Brand Zone", slug: "malik-brand-zone" },
    { title: "Custom workflows", description: "I connect what a customer submits to what your team needs next. For an embroidery quote, that means the brief and the original artwork arrive together.", project: "MS Crown Stitch", slug: "ms-crown-stitch" },
];

function About() {
    return <div className="folio-content">
        <p className="folio-kicker">About · Karachi, Pakistan</p>
        <h1>From interface<br />to infrastructure<span>.</span></h1>
        <div className="about-story">
            <div><h2>Muhammad Atta ul Hasnain</h2><p>I’m a full-stack developer and UI/UX designer with a background in visual design. My work ranges from the first screen a customer sees to the systems a team uses behind the scenes.</p>
                <p>At Envision Technologies, that meant building document workflows around departments, reviewers and permissions. For MS Crown Stitch, it meant making sure a customer’s artwork reaches the person preparing the quote.</p>
                <Link className="action pill" href="/work">Explore my work <ArrowUpRight /></Link></div>
            <div className="about-portrait">
                <Image src="/portrait.webp" alt="Muhammad Atta ul Hasnain" width={780} height={650} sizes="(max-width:700px) 90vw, 48vw" />
            </div>
        </div>
        <section className="about-services" aria-labelledby="about-services-title">
            <h2 id="about-services-title">What I can build for you.</h2>
            <div className="about-offerings">
                {services.map(service => <article key={service.slug}>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <Link className="about-example" href={`/work/${service.slug}`}>{service.project} ↗</Link>
                </article>)}
            </div>
        </section>
    </div>;
}

function CaseStudy({ project }: { project: (typeof projects)[number] }) {
    const study = caseStudies[project.slug];

    const collection = projects.filter(
        (item) => Boolean(item.archived) === Boolean(project.archived),
    );

    const currentIndex = collection.findIndex(
        (item) => item.slug === project.slug,
    );

    const nextProject = collection[(currentIndex + 1) % collection.length];
    const backHref = project.archived ? "/work/archive" : "/work";
    const backLabel = project.archived ? "Project archive" : "All work";

    return (
        <article className="folio-content">
            <Link href={backHref} className="folio-kicker">
                ← {backLabel}
            </Link>

            <h1>
                {project.name}
                <span>.</span>
            </h1>

            <p className="case-lede">{study?.intro ?? project.summary}</p>

            <div className="mx-auto my-16 max-w-5xl sm:my-24">
                <section className="border-t border-current/20 py-8 sm:py-12">
                    <h2>The challenge</h2>
                    <p className="max-w-[66ch] text-lg leading-relaxed">
                        {study?.challenge ?? project.challenge}
                    </p>
                </section>

                {study ? (
                    <>
                        {study.sections.map((section) => (
                            <section
                                key={section.title}
                                className="border-t border-current/20 py-8 sm:py-12"
                            >
                                <h2>{section.title}</h2>

                                <p className="max-w-[66ch] text-lg leading-relaxed">
                                    {section.body}
                                </p>

                                {section.image && (
                                    <figure className="mt-8">
                                        <a
                                            href={section.image.src}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={`Open full-size screenshot: ${section.title}`}
                                            className="block cursor-zoom-in bg-neutral-100 p-2 sm:p-6"
                                        >
                                            <Image
                                                src={section.image.src}
                                                alt={section.image.alt}
                                                width={section.image.width}
                                                height={section.image.height}
                                                sizes={
                                                    section.image.width < section.image.height
                                                        ? "(max-width: 480px) 86vw, 420px"
                                                        : "(max-width: 1100px) 86vw, 960px"
                                                }
                                                className={
                                                    section.image.width < section.image.height
                                                        ? "mx-auto h-auto w-full max-w-[420px]"
                                                        : "h-auto w-full"
                                                }
                                            />
                                        </a>
                                    </figure>
                                )}
                            </section>
                        ))}

                        <section className="border-t border-current/20 py-8 sm:py-12">
                            <h2>What changed</h2>
                            <p className="max-w-[66ch] text-lg leading-relaxed">
                                {study.outcome}
                            </p>
                        </section>
                    </>
                ) : (
                    <section className="border-t border-current/20 py-8 sm:py-12">
                        <h2>What I built</h2>
                        <p className="max-w-[66ch] text-lg leading-relaxed">
                            {project.delivery}
                        </p>
                    </section>
                )}

                {project.live && (
                    <a
                        className="action pill"
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Visit website <ArrowUpRight />
                    </a>
                )}
            </div>

            <dl className="case-meta">
                <div>
                    <dt>My role</dt>
                    <dd>{project.role}</dd>
                </div>
                <div>
                    <dt>Project focus</dt>
                    <dd>{project.type}</dd>
                </div>
                <div>
                    <dt>Tools & scope</dt>
                    <dd>{project.stack}</dd>
                </div>
            </dl>

            <section className="case-navigation" aria-label="Continue exploring">
                <Link
                    className="case-destination"
                    href={`/work/${nextProject.slug}`}
                >
                    <small>Next case study</small>
                    <strong>{nextProject.name}</strong>

                    {nextProject.image && (
                        <Image
                            src={nextProject.image}
                            alt=""
                            width={560}
                            height={280}
                            sizes="(max-width: 700px) 70vw, 24vw"
                        />
                    )}
                </Link>

                <Link className="action pill" href={backHref}>
                    {backLabel}
                </Link>
            </section>
        </article>
    );
}

function ContactSocials() {
    const links = [
        { label: "Gmail", href: "mailto:muhatta427@gmail.com" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/m-atta-ul-hasnain" },
        { label: "WhatsApp", href: "https://wa.me/923363237543" },
        { label: "Instagram", href: "https://www.instagram.com/ma.hasnain.design/" },
    ];

    return <footer className="mx-auto w-[89%] max-w-304 py-8 md:w-[84%]">
        <nav aria-label="Contact links" className="flex flex-wrap gap-x-8 gap-y-2">
            {links.map(({ label, href }) => <a key={label} href={href}
                className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:underline focus-visible:underline">
                {label} <span aria-hidden="true"><ArrowUpRight /></span>
            </a>)}
        </nav>
    </footer>;
}

export default async function PortfolioPage({ params }: Props) {
    const { route } = await params;
    const [area, slug] = route;
    const archived = route.join("/") === "work/archive";
    const project = area === "work" && route.length === 2 ? projects.find(p => p.slug === slug) : undefined;
    if (!archived && !project && (route.length !== 1 || !["work", "about", "contact"].includes(area))) notFound();
    return <main key={route.join("/")} className={"folio-page" + (area === "contact" ? " folio-dark" : "")}>
        <Header current={area} /><PortfolioMotion current={area} />
        {project ? <CaseStudy project={project} /> : area === "work" ? <Work archived={archived} /> : area === "about" ? <About /> : <Contact />}
        {area === "contact" ? <ContactSocials /> : <Footer />}
    </main>;
}
