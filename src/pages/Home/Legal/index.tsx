// Components and Assets 
import SectionHeading from "@/components/SectionHeading";
import { COMPANY } from "@/assets";

const sections = [
    ["Entity & registration", `${COMPANY.legal}, registered in Geneva, Switzerland under commercial register number ${COMPANY.reg}, with global headquarters at ${COMPANY.hq}. All allocations are contracted with this entity.`],
    ["Nature of the service", "Wealth-bond Finance provides technical infrastructure for digital asset staking and automated reward generation. Rewards originate from the underlying validation networks. We do not provide advisory services and make no recommendation as to the suitability of any allocation."],
    ["Risk disclosure", "Digital asset staking carries technological, network, and liquidity risk. Reward rates are variable and may fall to zero. Validation networks may impose penalties (slashing) for node faults, and allocation terms reflect network unbonding periods during which release is not possible."],
    ["Security & compliance", "Our Digital Asset Security Management System is audited under ISO/IEC 27001 by an independent assessor, with annual surveillance reviews. Certification attests to control design and operation; it is not a guarantee against loss."],
    ["Jurisdictional restrictions", "Allocations are unavailable to residents of jurisdictions where the provision of digital asset staking services requires a licence we do not hold. Participants are responsible for confirming local eligibility."],
    ["Data protection", "Participant data is processed under Swiss data protection law and retained only for the periods required by our audit and record-keeping obligations. Requests regarding personal data may be directed to our support desk."],
    ["Governing law", "These terms are governed by the laws of Switzerland, with the courts of Geneva holding exclusive jurisdiction over any dispute."],
];

export default function Legal() {
    return (
        <section className="bodyClass">
            <SectionHeading
                eyebrow="Legal & Disclosures"
                title="The legal foundation."
                body="Full disclosure of entity, service scope, risk, and jurisdiction."
            />
            <div className="gap-16 grid lg:grid-cols-12 mt-16">
                <div className="lg:col-span-8 border-t hairline">
                    {sections.map(([t, b], i) => (
                        <div key={t} className="gap-4 grid sm:grid-cols-12 py-10 border-b hairline">
                            <div className="sm:col-span-2 font-heading text-primary/70 text-xl md:text-2xl xl:text-3xl">0{i + 1}</div>
                            <div className="sm:col-span-10">
                                <h2 className="font-heading text-lg md:text-xl xl:text-2xl">{t}</h2>
                                <p className="mt-3 text-muted-foreground leading-relaxed">{b}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <aside className="lg:col-span-4">
                    <div className="lg:top-28 lg:sticky p-8 border hairline">
                        <div className="text-primary eyebrow">Compliance desk</div>
                        <p className="mt-4 text-muted-foreground">
                            Requests for attestation reports or compliance documentation are handled directly by our Geneva office.
                        </p>
                        <a href={`mailto:${COMPANY.email}`} className="block mt-6 font-heading text-primary text-lg md:text-xl xl:text-2xl hover:underline">
                            {COMPANY.email}
                        </a>
                    </div>
                </aside>
            </div>
        </section>
    );
}