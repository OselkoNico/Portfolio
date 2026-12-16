import { useLanguage } from "../hooks/useLanguage";
import { ABOUT_PAGE } from "../data/aboutPage";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactSection() {
    const { contact, availability } = ABOUT_PAGE[useLanguage()];

    return (
        <>
            <header className="inner-page-width inner-page-intro space-y-4">
                <h1 className="inner-page-title">{contact.title}</h1>
                <p className="copy-text">{availability.description}</p>
            </header>
            <section className="bg-night-deep">
                <div className="inner-page-width split-section">
                    <ContactInfo />
                    <ContactForm />
                </div>
            </section>
        </>
    );
}
