import GridZone from "../components/ui/GridZone";
import Eyebrow from "../components/ui/Eyebrow";
import { ABOUT_PAGE } from "../data/aboutPage";
import AboutHeader from "../sections/AboutHeader";
import AboutStory from "../sections/AboutStory";
import AvailabilityCard from "../sections/AvailabilityCard";
import ContactForm from "../sections/ContactForm";
import ContactInfo from "../sections/ContactInfo";
import MilestoneTimeline from "../sections/MilestoneTimeline";

export default function About() {
    const { eyebrow, title, description } = ABOUT_PAGE.contact;

    return (
        <>
            <GridZone variant="page">
                <div className="mx-auto max-w-screen-2xl px-4 pb-16 sm:px-6 lg:px-8">
                    <AboutHeader />
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                        <div className="min-w-0 space-y-6">
                            <AboutStory />
                            <AvailabilityCard />
                        </div>
                        <MilestoneTimeline />
                    </div>
                </div>
            </GridZone>
            <section id="contacto" aria-labelledby="about-contact" className="bg-night-deep">
                <div className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8">
                    <header className="space-y-3 pb-8 md:pb-10">
                        <Eyebrow text={eyebrow} />
                        <h2 id="about-contact" className="text-2xl font-bold text-balance sm:text-3xl">{title}</h2>
                        <p className="max-w-prose text-slate-300">{description}</p>
                    </header>
                    <div className="grid items-start gap-6 lg:grid-cols-2">
                        <ContactInfo />
                        <ContactForm />
                    </div>
                </div>
            </section>
        </>
    );
}
