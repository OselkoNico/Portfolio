import { useLayoutEffect, useRef } from "react";
import { useLanguage } from "../hooks/useLanguage";
import { useLocation } from "react-router-dom";
import { ABOUT_PAGE } from "../data/aboutPage";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import { CONTACT_HASH } from "../data/routes";

const CONTACT_ID = CONTACT_HASH.slice(1);

export default function ContactSection() {
    const language = useLanguage();
    const { hash } = useLocation();
    const headingRef = useRef<HTMLHeadingElement>(null);

    useLayoutEffect(() => {
        if (hash !== CONTACT_HASH) return;

        headingRef.current?.focus({ preventScroll: true });
        headingRef.current?.scrollIntoView();
    }, [hash]);

    return (
        <section aria-labelledby={CONTACT_ID} className="bg-night-deep py-10">
            <div className="inner-page-width">
                <h2 ref={headingRef} id={CONTACT_ID} tabIndex={-1} className="mb-5 text-2xl leading-tight font-bold">
                    {ABOUT_PAGE[language].contact.title}
                </h2>
                <div className="grid items-start gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                    <ContactInfo />
                    <ContactForm />
                </div>
            </div>
        </section>
    );
}
