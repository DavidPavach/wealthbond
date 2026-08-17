// Assets and Components
import { STEPS } from "@/assets";
import SectionHeading from "@/components/SectionHeading";

export default function StakingStepper() {
    return (
        <section className="bodyClass">
            <SectionHeading
                eyebrow="The Staking Process"
                title="Three intervals from allocation to reward."
                body="A single, auditable path. No speculation, no discretionary handling — allocations move through defined stages within audited infrastructure."
            />

            <div className="gap-0 grid md:grid-cols-3 mt-16 border-t hairline">
                {STEPS.map((s) => (
                    <div key={s.n} className="py-12 md:pr-10 md:pl-0 first:md:pl-0 md:border-r last:md:border-r-0 border-b md:border-b-0 hairline">
                        <div className="font-heading text-primary/70 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">{s.n}</div>
                        <h3 className="mt-6 text-lg md:text-xl xl:text-2xl">{s.title}</h3>
                        <p className="mt-4 max-w-sm text-[15px] text-muted-foreground leading-relaxed">{s.body}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}