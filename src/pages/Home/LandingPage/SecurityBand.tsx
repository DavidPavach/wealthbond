import { Link } from "@tanstack/react-router";

// Icons
import { ShieldSecurity, CpuCharge, Lock, DocumentText1 } from "iconsax-reactjs";

const points = [
    { icon: ShieldSecurity, title: "ISO/IEC 27001 Audited", body: "Digital Asset Security Management assessed by independent Swiss auditors." },
    { icon: CpuCharge, title: "Distributed Validation", body: "Allocations spread across independent nodes; no single point of failure." },
    { icon: Lock, title: "Segregated Custody", body: "Allocation keys held in multi-signature, air-gapped hardware modules." },
    { icon: DocumentText1, title: "Continuous Attestation", body: "Quarterly infrastructure attestation reports available to all participants." },
];

export default function SecurityBand() {
    return (
        <section className="bg-card border-y hairline">
            <div className="items-center gap-16 grid lg:grid-cols-12 bodyClass">
                <div className="lg:col-span-5">
                    <img
                        src="security.png"
                        alt="Polished metal conduits inside a validation node facility"
                        className="border w-full h-[380px] lg:h-[520px] object-cover hairline"
                    />
                </div>
                <div className="lg:col-span-7 lg:pl-8">
                    <div className="text-primary eyebrow">Data &amp; Security</div>
                    <h2 className="mt-5 font-heading text-2xl md:text-3xl lg:text-4xl xl:text-5xl">Assets secured through audited node networks.</h2>
                    <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
                        Every allocation is deployed into validation infrastructure operated under Swiss security standards, with
                        independent verification of key handling, node integrity, and reward settlement.
                    </p>

                    <div className="gap-10 grid sm:grid-cols-2 mt-12">
                        {points.map((p) => (
                            <div key={p.title}>
                                <p.icon className="size-5 md:size-5.5 xl:size-6 text-primary" />
                                <h3 className="mt-4 font-heading text-base md:text-lg xl:text-xl">{p.title}</h3>
                                <p className="mt-2 text-muted-foreground leading-relaxed smallText">{p.body}</p>
                            </div>
                        ))}
                    </div>

                    <Link to="/infrastructure" className="inline-flex mt-12 font-semibold text-primary hover:underline smallText">
                        Read the infrastructure protocol
                    </Link>
                </div>
            </div>
        </section>
    );
}