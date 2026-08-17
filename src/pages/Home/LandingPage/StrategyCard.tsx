// Icons
import { ArrowRight3 } from "iconsax-reactjs";


type Strategy = {
    slug: string;
    name: string;
    tier: string;
    rewards: string;
    stability: string;
    lock: string;
    minimum: string;
    summary: string;
    detail: string;
}

export default function StrategyCard({ strategy }: { strategy: Strategy }) {
    return (
        <article className="flex flex-col bg-card p-4 md:p-6 xl:p-8 border hover:border-primary/60 transition-colors hairline">
            <div className="text-primary eyebrow">{strategy.tier}</div>
            <h3 className="mt-4 text-xl md:text-2xl xl:text-3xl">{strategy.name}</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed smallText">{strategy.summary}</p>

            <dl className="mt-8 border-t divide-y divide-border/60 hairline">
                {[
                    ["Projected Annual Rewards", strategy.rewards],
                    ["Validation Stability", strategy.stability],
                    ["Allocation Term", strategy.lock],
                    ["Minimum Allocation", strategy.minimum],
                ].map(([k, v]) => (
                    <div key={k} className="flex justify-between items-baseline py-3">
                        <dt className="text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">{k}</dt>
                        <dd className="font-semibold smallText">{v}</dd>
                    </div>
                ))}
            </dl>

            <a
                href={`/strategy#${strategy.slug}`}
                aria-label={`View details for ${strategy.name} staking strategy`}
                className="inline-flex items-center gap-2 hover:gap-3 mt-8 font-semibold text-primary transition-all smallText"
            >
                View allocation details <ArrowRight3 className="size-3 md:size-3.5 xl:size-4" />
            </a>
        </article>
    );
}