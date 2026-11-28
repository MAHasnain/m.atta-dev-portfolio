import { ArrowUpRight } from "lucide-react";
import { MotionLink as Link } from "../../app/RouteCurtain";
import s from "./Portfolio.module.css";

export default function Footer({ onContactPage = false }: { onContactPage?: boolean }) {
  return (
    <footer id="contact" className={s.footer}>
      <h2>Let’s work<br/>together.</h2>
      <div className={s.rule}><Link className={`action ${s.circle}`} href={onContactPage ? "mailto:muhatta427@gmail.com" : "/contact"}>Get in touch</Link></div>
      <div className={s.contacts}><a className="action pill" href="mailto:muhatta427@gmail.com">muhatta427@gmail.com</a><a className="action pill" href="tel:+923363237543">+92 336 3237543</a><a className="action pill" href="https://www.linkedin.com/in/m-atta-ul-hasnain">LinkedIn <ArrowUpRight /></a></div>
    </footer>
  );
}
