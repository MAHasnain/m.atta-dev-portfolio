import { MotionLink as Link } from "./RouteCurtain";
import HomeHero from "../components/home/HomeHero";
import PortfolioMotion from "../components/home/PortfolioMotion";
import SelectedWork from "../components/work/SelectedWork";
import s from "../components/home/Portfolio.module.css";
import Footer from "../components/home/Footer";

export default function Home() {
  return <main className={s.page}>
    <HomeHero />
    <PortfolioMotion />
    <section id="about" className={s.about}>
      <h2>I design and build software for the way people work.</h2>
      <div><p>From a document approval system to a showroom catalog, I turn business requirements into interfaces, APIs and working products.</p><Link className={`action ${s.circle}`} href="/about">About me ↗</Link></div>
    </section>
    <div id="work"><SelectedWork /><div className="more-work"><Link className="action pill" href="/work">More work ↗</Link></div></div>
    <Footer />
  </main>;
}
