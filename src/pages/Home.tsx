import CtaBanner from "../sections/CtaBanner";
import ContactCTA from "../sections/ContactCTA";
import FeaturedProjects from "../sections/FeaturedProjects";
import Hero from "../sections/Hero";
import Experience from "../sections/Experience";
import ChalkFeature from "../sections/ChalkFeature";
import Specialities from "../sections/Specialities";

export default function Home() {
    return (
        <>
            <Hero />
            <Experience />
            <ChalkFeature />
            <FeaturedProjects />
            <Specialities />
            <CtaBanner />
            <ContactCTA />
        </>
    );
}
