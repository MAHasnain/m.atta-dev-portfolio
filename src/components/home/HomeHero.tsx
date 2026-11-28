import { MotionLink as Link } from "@/app/RouteCurtain";
import Image from "next/image";
import s from "./HomeHero.module.css";
import { ArrowDownRight, Globe } from "lucide-react";

export default function HomeHero() {
  return (
    <>
      <section className={s.hero} id="home" aria-label="M. Atta ul Hasnain">
        <Image className={s.photo} src="/portrait.webp" alt="M. Atta ul Hasnain" fill priority sizes="100vw" />
        <header className={s.header}>
          <a className={s.credit} href="#home" aria-label="M. Atta ul Hasnain, home">
            <b aria-hidden="true">©</b><span><i>code by MAH</i><i>M. Atta ul Hasnain</i></span>
          </a>
          <nav aria-label="Portfolio">{["Work", "About", "Contact"].map(label => <Link key={label} href={"/" + label.toLowerCase()} data-magnetic>{label}</Link>)}</nav>
        </header>
        <div className={s.location}>Based in<br />Karachi, Pakistan <span aria-hidden="true"><span aria-hidden="true">
          <Globe size="1em" strokeWidth={1.5} />
        </span>
        </span></div>
        <div className={s.role}><span aria-hidden="true">
          <span aria-hidden="true">
            <ArrowDownRight size="1em" strokeWidth={1.5} />
          </span>
        </span>Full-stack developer<br />&amp; UI/UX designer</div>
        <h1 className={s.marquee} aria-label="M. Atta ul Hasnain"><span data-marquee aria-hidden="true">{[0, 1].map(i => <i key={i}>M. Atta ul Hasnain —&nbsp;</i>)}</span></h1>
      </section>
    </>
  );
}
