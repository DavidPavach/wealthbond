const metrics = [
    ["Digital assets staked", "1.42B units"],
    ["Validation nodes operated", "218"],
    ["Rewards distributed, 2025", "94.7M units"],
    ["Jurisdictions served", "37"],
];

export default function MetricsRow() {
    return (
        <section className="bodyClass">
            <div className="gap-px grid sm:grid-cols-2 lg:grid-cols-4 bg-border/30 border hairline">
                {metrics.map(([label, value]) => (
                    <div key={label} className="bg-background p-4 md:p-6 xl:p-8">
                        <div className="font-heading text-2xl md:text-3xl lg:text-4xl xl:text-5xl">{value}</div>
                        <div className="mt-3 text-muted-foreground smallText">{label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}