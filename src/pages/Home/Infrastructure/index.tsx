// Components
import SectionHeading from "@/components/SectionHeading";
import SecurityBand from "../LandingPage/SecurityBand";
import MetricsRow from "../LandingPage/MetricsRow";
import CtaBand from "../LandingPage/CTABand";

const protocols = [
    ["Key Custody", "Allocation keys are generated and stored inside air-gapped hardware security modules under multi-signature control. No single operator can authorise a movement."],
    ["Node Integrity", "Validation nodes run on dedicated hardware in two Swiss facilities with independent power and network paths, monitored continuously for slashing conditions."],
    ["Access Control", "Role-based access with hardware-token authentication; every privileged action is written to an append-only audit ledger retained for seven years."],
    ["Settlement Assurance", "Reward settlement is reconciled twice daily against on-network records, with discrepancies escalated before distribution."],
    ["Incident Response", "A documented response protocol tested twice annually, including network isolation and allocation freeze procedures."],
];

export default function Infrastructure() {
    return (
        <>
            <section className="bodyClass">
                <SectionHeading
                    eyebrow="Network Data"
                    title="The infrastructure protocol."
                    body="Wealth-bond Finance operates its own validation infrastructure. Nothing about our security posture is outsourced to an unnamed third party."
                />
            </section>

            <div className="mx-auto px-6 md:px-10 max-w-[1400px]">
                <img
                    src="infrastructure.png"
                    alt="Symmetrical brutalist concrete architecture representing the validation facility"
                    className="border w-full h-[320px] md:h-[520px] object-cover hairline"
                />
            </div>

            <section className="gap-16 grid lg:grid-cols-12 bodyClass">
                <div className="lg:col-span-4">
                    <div className="lg:top-28 lg:sticky">
                        <div className="text-primary eyebrow">ISO/IEC 27001</div>
                        <h2 className="mt-5 font-heading text-2xl md:text-3xl xl:text-4xl">Audited for Digital Asset Security Management.</h2>
                        <p className="mt-6 text-muted-foreground leading-relaxed">
                            Certification covers the full lifecycle of an allocation — from key generation through node deployment,
                            reward settlement, and release. Surveillance audits are conducted annually by an independent assessor.
                        </p>
                        <div className="mt-8 p-6 border hairline">
                            <div className="text-muted-foreground smallText">Certified entity</div>
                            <div className="mt-1 font-semibold">Wealth-bond Global Technologies S.A.</div>
                            <div className="mt-4 text-muted-foreground smallText">Registration</div>
                            <div className="mt-1 font-semibold">CHE-192.483.710</div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 border-t hairline">
                    {protocols.map(([title, body], i) => (
                        <div key={title} className="gap-6 grid sm:grid-cols-12 py-10 border-b hairline">
                            <div className="sm:col-span-3 font-heading text-primary/70 text-2xl md:text-3xl xl:text-4xl">0{i + 1}</div>
                            <div className="sm:col-span-9">
                                <h3 className="font-heading text-lg md:text-xl xl:text-2xl">{title}</h3>
                                <p className="mt-3 text-muted-foreground leading-relaxed">{body}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <SecurityBand />
            <div className="pt-24 lg:pt-32">
                <MetricsRow />
            </div>
            <CtaBand />
        </>
    );
}