// Components
import SectionHeading from "@/components/SectionHeading";
import RewardForecaster from "../LandingPage/RewardForecaster";
import CtaBand from "../LandingPage/CTABand";
import TrustMarquee from "../LandingPage/TrustMarquee";
import { STRATEGIES } from "@/assets";

export default function Strategies() {
    return (
        <>
            <section className="bodyClass">
                <SectionHeading
                    eyebrow="Allocations"
                    title="Digital asset strategies, stated plainly."
                    body="Three allocation tiers spanning conservative validation networks to higher-participation emerging networks. Reward ranges are published, variable, and settled daily."
                />
            </section>
            <TrustMarquee />

            <div className="mx-auto px-4 md:px-6 lg:px-8 xl:px-10 max-w-screen-2xl">
                {STRATEGIES.map((s, i) => (
                    <article key={s.slug} id={s.slug} className="gap-12 grid lg:grid-cols-12 py-20 border-b scroll-mt-28 hairline">
                        <div className="lg:col-span-5">
                            <div className="text-primary eyebrow">{s.tier}</div>
                            <h2 className="mt-4 font-heading text-2xl sm:text-3xl md:text-4xl xl:text-5xl">{s.name}</h2>
                            <div className="mt-8 font-heading text-primary text-3xl sm:text-4xl md:text-5xl xl:text-6xl">{s.rewards}</div>
                            <div className="text-muted-foreground smallText">Projected annual rewards</div>
                        </div>
                        <div className="lg:col-span-7">
                            <p className="leading-relaxed">{s.summary}</p>
                            <p className="mt-6 text-muted-foreground leading-relaxed smallText">{s.detail}</p>
                            <dl className="gap-px grid sm:grid-cols-3 mt-10 bg-border/30 border hairline">
                                {[
                                    ["Validation Stability", s.stability],
                                    ["Allocation Term", s.lock],
                                    ["Minimum Allocation", s.minimum],
                                ].map(([k, v]) => (
                                    <div key={k} className="bg-background p-6">
                                        <dt className="text-muted-foreground smallText">{k}</dt>
                                        <dd className="mt-2 font-heading text-xl md:text-2xl xl:text-3xl">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div className="mt-8 text-[10px] text-muted-foreground/80 md:text-[11px] xl:text-xs">Strategy 0{i + 1} of 03 · Rewards variable, not guaranteed</div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="bodyClass">
                <RewardForecaster />
            </div>
            <CtaBand />
        </>
    );
}