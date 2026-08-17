// Components
import SectionHeading from "@/components/SectionHeading";
import TrustMarquee from "../LandingPage/TrustMarquee";
import MetricsRow from "../LandingPage/MetricsRow";
import CtaBand from "../LandingPage/CTABand";

// Assets
import { COMPANY } from "@/assets";

const principles = [
    ["Custody before yield", "No reward rate justifies loose handling of an allocation. Security decisions precede commercial ones."],
    ["Published terms only", "Every strategy states its term, minimum, and reward range in advance. Nothing is negotiated in private."],
    ["Operational transparency", "Quarterly attestation reports and a permanent audit ledger are available to every participant."],
];

export default function About() {
    return (
        <>
            <section className="bodyClass">
                <SectionHeading
                    eyebrow="About Wealth-bond"
                    title="A Geneva house built for digital asset utility."
                    body="We provide secure infrastructure for digital asset staking and automated reward generation — combining the discipline of Swiss financial operations with the transparency of decentralised validation networks."
                />
            </section>

            <div className="mx-auto px-4 md:px-6 lg:px-8 xl:px-10 max-w-screen-2xl">
                <img
                    src="about.png"
                    alt="Aerial view of the Rhone river through Geneva at dawn"
                    className="border w-full h-[300px] md:h-[480px] object-cover hairline"
                />
            </div>
            <div className="mt-16">
                <TrustMarquee />
            </div>

            <section className="gap-16 grid lg:grid-cols-12 lg:py-32 bodyClass">
                <div className="lg:col-span-6">
                    <h2 className="font-heading text-3xl md:text-4xl xl:text-5xl">Our mandate</h2>
                    <p className="mt-8 leading-relaxed">
                        Wealth-bond Global Technologies S.A. was formed to answer a narrow question: how can a holder of digital
                        assets put those assets to work without surrendering control of them?
                    </p>
                    <p className="mt-6 text-muted-foreground leading-relaxed">
                        Our answer is infrastructure. We operate validation nodes rather than broker access to someone else's. We
                        publish the terms of every allocation. And we submit the entire security management system to independent
                        audit under ISO/IEC 27001, because a claim that cannot be verified is not a claim worth making.
                    </p>
                    <p className="mt-6 text-muted-foreground leading-relaxed">
                        From our headquarters at {COMPANY.hq}, we serve participants across 37 jurisdictions with dynamic
                        allocation strategies and continuous reward distribution.
                    </p>
                </div>

                <div className="lg:col-span-6 lg:pl-8">
                    <div className="text-primary eyebrow">Operating principles</div>
                    <div className="mt-8 border-t hairline">
                        {principles.map(([t, b]) => (
                            <div key={t} className="py-8 border-b hairline">
                                <h3 className="font-heading text-lg md:text-xl xl:text-2xl">{t}</h3>
                                <p className="mt-3 text-muted-foreground leading-relaxed">{b}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-10 p-4 md:p-6 xl:p-8 border hairline">
                        <img
                            src="about1.png"
                            alt="Macro detail of the architectural glass facade of a Geneva bank"
                            className="w-full h-56 object-cover"
                        />
                        <div className="mt-6 text-muted-foreground smallText">Legal entity</div>
                        <div className="mt-1 font-semibold">{COMPANY.legal} · {COMPANY.reg}</div>
                    </div>
                </div>
            </section>

            <MetricsRow />
            <CtaBand />
        </>
    );
}