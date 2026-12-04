import AboutHeader from "../sections/AboutHeader";
import AboutStory from "../sections/AboutStory";
import AvailabilityCard from "../sections/AvailabilityCard";
import ContactSection from "../sections/ContactSection";
import MilestoneTimeline from "../sections/MilestoneTimeline";

export default function About() {
    return (
        <>
            <AboutHeader />
            <div className="inner-page-width pb-12">
                <div className="grid items-start gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                    <AboutStory />
                    <AvailabilityCard />
                </div>
                <MilestoneTimeline />
            </div>
            <ContactSection />
        </>
    );
}
