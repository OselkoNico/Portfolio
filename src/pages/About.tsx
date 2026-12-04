import PipeDivider from "../components/ui/PipeDivider";
import AboutHeader from "../sections/AboutHeader";
import AboutStory from "../sections/AboutStory";
import AvailabilityCard from "../sections/AvailabilityCard";
import ContactSection from "../sections/ContactSection";
import MilestoneTimeline from "../sections/MilestoneTimeline";

export default function About() {
    return (
        <>
            <AboutHeader />
            <PipeDivider />
            <div className="inner-page-width">
                <div className="grid items-start gap-x-16 gap-y-6 pt-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                    <AboutStory />
                    <AvailabilityCard />
                </div>
                <MilestoneTimeline />
            </div>
            <PipeDivider isFlipped />
            <ContactSection />
        </>
    );
}
