"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { FormEvent } from "react";

const email = "muhatta427@gmail.com";
const portrait = "/mah-round.png";

const fields = [
    { name: "name", label: "What’s your name?", hint: "Your name", required: true, complete: "name" },
    { name: "email", label: "Where can I reply?", hint: "you@company.com", required: true, complete: "email" },
    { name: "company", label: "What’s your company or organization?", hint: "Company name (optional)", complete: "organization" },
    { name: "service", label: "What can I help you build?", hint: "A storefront, an internal tool, a website…" },
    { name: "message", label: "Tell me about the project.", hint: "What are you working on, and what would you like to improve?", required: true },
];

function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const subject = "Project inquiry from " + value("name");
    const body = [
        "From: " + value("name"), "Reply to: " + value("email"),
        value("company") && "Organization: " + value("company"),
        value("service") && "Services: " + value("service"),
        "", value("message")
    ].filter((line, index) => line || index === 4).join("\r\n");
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

export default function ContactPage() {
    return <section className="inquiry" aria-labelledby="inquiry-title">
        <h1 id="inquiry-title">Let’s start a<br />project together.</h1>
        <div className="inquiry-portrait">
            <Image src={portrait} alt="Muhammad Atta ul Hasnain" width={144} height={144} sizes="128px" />
            <span aria-hidden="true">↘</span>
        </div>
        <form className="inquiry-form" onSubmit={openDraft}>
            {fields.map((field, index) => <div className="inquiry-field" key={field.name}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                    <label htmlFor={"inquiry-" + field.name}>{field.label}{field.required && <small> *</small>}</label>
                    {field.name === "message"
                        ? <textarea id="inquiry-message" name="message" rows={4} required placeholder={field.hint} />
                        : <input id={"inquiry-" + field.name} name={field.name} type={field.name === "email" ? "email" : "text"}
                            autoComplete={field.complete} required={field.required} placeholder={field.hint} />}
                </div>
            </div>)}
            <div className="inquiry-submit"><button className="action" type="submit">Send it!</button></div>
            {/* <p className="inquiry-note">Review and send your draft in your email app.</p> */}
        </form>
        <aside className="inquiry-details" aria-label="Contact information">
            <section><h2>Contact details</h2><a href={"mailto:" + email}>{email}</a>
                <a href="tel:+923363237543">+92 336 3237543</a></section>
            <section><h2>Based in</h2><p>Karachi, Pakistan</p></section>
            <section><h2>Socials</h2><a href="https://www.linkedin.com/in/m-atta-ul-hasnain">LinkedIn <ArrowUpRight /></a></section>
        </aside>
    </section>;
}
