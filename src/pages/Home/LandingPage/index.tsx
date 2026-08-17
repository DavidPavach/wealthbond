// Assets
import { STRATEGIES } from "@/assets";

// Components
import SectionHeading from "@/components/SectionHeading";
import HeroSection from "./HeroSection";
import StakingStepper from "./StakingStepper";
import TrustMarquee from "./TrustMarquee";
import StrategyCard from "./StrategyCard";
import RewardForecaster from "./RewardForecaster";
import SecurityBand from "./SecurityBand";
import MetricsRow from "./MetricsRow";
import FaqSection from "./FaqSection";
import CtaBand from "./CTABand";

const Index = () => {

    return (
        <main>
            <HeroSection />
            <TrustMarquee />
            <StakingStepper />
            <section className="border-t hairline">
                <div className="bodyClass">
                    <SectionHeading
                        eyebrow="The Strategy Gallery"
                        title="Curated allocations, published terms."
                        body="Each strategy states its reward range, validation stability, and term before you commit a single unit."
                    />
                    <div className="gap-8 grid md:grid-cols-2 lg:grid-cols-3 mt-16">
                        {STRATEGIES.map((s) => (
                            <StrategyCard key={s.slug} strategy={s} />
                        ))}
                    </div>
                    <div className="mt-16">
                        <RewardForecaster />
                    </div>
                </div>
            </section>
            <SecurityBand />
            <div className="pt-24 md:pt-28 xl:pt-32">
                <MetricsRow />
            </div>
            <FaqSection />
            <CtaBand />
        </main>
    );
}

export default Index;