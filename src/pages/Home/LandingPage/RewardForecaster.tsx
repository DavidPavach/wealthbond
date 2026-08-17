import { useState } from "react";

// Components and Assets
import { Slider } from "@/components/ui/slider";
import { STRATEGIES } from "@/assets";

const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

export default function RewardForecaster() {

    const [amount, setAmount] = useState([25000]);
    const [active, setActive] = useState(STRATEGIES[1].slug);
    const strategy = STRATEGIES.find((s) => s.slug === active);
    const rate = parseFloat(strategy?.rewards || "12.6") / 100;
    const annual = amount[0] * rate;

    return (
        <div className="bg-card p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 border hairline">

            <div className="text-primary eyebrow">The Reward Forecaster</div>
            <h3 className="mt-4 text-2xl md:text-3xl lg:text-3xl xl:text-4xl">Simulate reward generation.</h3>

            <div className="flex flex-wrap gap-2 mt-10">
                {STRATEGIES.map((s) => (
                    <button
                        key={s.slug}
                        onClick={() => setActive(s.slug)}
                        className={`rounded-full border px-5 py-2 smallText cursor-pointer font-semibold transition-colors ${active === s.slug ? "border-primary bg-primary text-primary-foreground" : "border-foreground/20 text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        {s.name}
                    </button>
                ))}
            </div>

            <div className="mt-10">
                <div className="flex justify-between items-baseline">
                    <span className="text-muted-foreground smallText">Allocation size</span>
                    <span className="font-heading text-xl md:text-2xl xl:text-3xl">{fmt(amount[0])} units</span>
                </div>
                <Slider
                    value={amount}
                    onValueChange={setAmount}
                    min={1000}
                    max={500000}
                    step={1000}
                    className="mt-6"
                    aria-label="Allocation size"
                />
            </div>

            <div className="gap-8 grid sm:grid-cols-3 mt-12 pt-8 border-t hairline">
                {[
                    ["Annual Rewards", `${fmt(annual)} units`],
                    ["Monthly Distribution", `${fmt(annual / 12)} units`],
                    ["Reward Rate", strategy?.rewards],
                ].map(([k, v]) => (
                    <div key={k}>
                        <div className="text-muted-foreground smallText">{k}</div>
                        <div className="mt-2 font-heading text-primary text-xl md:text-2xl xl:text-3xl">{v}</div>
                    </div>
                ))}
            </div>

            <p className="mt-8 text-[10px] text-muted-foreground/80 md:text-[11px] xl:text-xs leading-relaxed">
                Simulated figures based on published network reward ranges. Rates are variable and determined by validation
                network participation, not guaranteed by Wealth-bond Finance.
            </p>
        </div>
    );
}