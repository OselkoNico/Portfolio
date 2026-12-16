import ContactCTA from "../sections/ContactCTA";
import FeaturedProjects from "../sections/FeaturedProjects";
import Hero from "../sections/Hero";
import ChalkFeature from "../sections/ChalkFeature";
import Specialities from "../sections/Specialities";

export default function Home() {
    return (
        <>
            <Hero />
            <ChalkFeature />
            <FeaturedProjects />
            <Specialities />
            <ContactCTA />
        </>
    );
}
