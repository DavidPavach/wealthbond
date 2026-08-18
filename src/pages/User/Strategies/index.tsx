import { Link } from "@tanstack/react-router";

// Services and Utils
import { usePlans } from "@/services/queries.service";
import { formatCurrency } from "@/utils/format";

// Components
import { ErrorScreen } from "@/components/ErrorComponents";

// Icons
import { ArrowRight2, Chart2, Clock, Money2 } from "iconsax-reactjs";

const Index = () => {

    const { data, isFetching, isLoading, isError, refetch, } = usePlans();
    const strategies: Plans[] = data?.data || [];

    if (isLoading) {
        return (
            <div className="flex flex-col justify-center items-center min-h-[80vh]">
                <div className="mb-4 border-4 border-primary border-t-transparent rounded-full size-10 animate-spin" />

                <p className="text-muted-foreground text-sm">
                    Loading strategies...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <ErrorScreen
                variant="fullscreen"
                size="sm"
                type="500"
                onRetry={refetch}
            />
        );
    }

    return (
        <main className="px-4 sm:px-6 lg:px-8 py-6 md:py-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <header className="mx-auto mb-8 md:mb-12 max-w-2xl text-center">
                    <div className="inline-flex items-center bg-primary/10 mb-3 px-3 py-1 rounded-full font-medium text-[10px] text-primary md:text-[11px] xl:text-xs">
                        Investment Strategies
                    </div>

                    <h1 className="font-bold text-foreground text-3xl md:text-4xl xl:text-5xl tracking-tight">
                        Choose Your Strategy
                    </h1>

                    <p className="mt-3 text-muted-foreground leading-relaxed smallText">
                        Explore our investment strategies and choose one that
                        best aligns with your financial goals and investment
                        preferences.
                    </p>
                </header>

                {/* Empty State */}
                {strategies.length === 0 ? (
                    <div className="flex flex-col justify-center items-center px-6 py-16 border border-border border-dashed rounded-2xl text-center">
                        <div className="flex justify-center items-center bg-muted mb-4 rounded-full size-10 md:size-12 xl:size-14">
                            <Chart2 className="size-5 md:size-6 xl:size-7 text-muted-foreground" />
                        </div>

                        <h2 className="font-semibold text-base md:text-lg xl:text-xl">
                            No strategies available
                        </h2>

                        <p className="mt-2 max-w-md text-muted-foreground smallText">
                            There are currently no investment strategies
                            available. Please check back later.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Strategy count / status */}
                        <div className="flex justify-between items-center gap-4 mb-4">
                            <div>
                                <h2 className="font-semibold text-base md:text-lg xl:text-xl">
                                    Available Strategies
                                </h2>

                                <p className="text-muted-foreground text-xs md:text-sm">
                                    Select a strategy to get started.
                                </p>
                            </div>

                            <span className="bg-muted px-3 py-1 rounded-full font-medium text-muted-foreground text-xs whitespace-nowrap">
                                {strategies.length}{" "}
                                {strategies.length === 1
                                    ? "strategy"
                                    : "strategies"}
                            </span>
                        </div>

                        {/* Strategies */}
                        <div className="gap-4 md:gap-5 grid sm:grid-cols-2 lg:grid-cols-3">
                            {strategies.map((strategy: Plans) => (
                                <article
                                    key={strategy._id}
                                    className="group flex flex-col bg-card hover:shadow-md border border-border rounded-2xl overflow-hidden transition-shadow"
                                >
                                    {/* Card Header */}
                                    <div className="p-5 md:p-6">
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="min-w-0">
                                                <h3 className="font-semibold text-foreground text-base md:text-lg xl:text-xl truncate capitalize">
                                                    {strategy.title}
                                                </h3>

                                                <p className="mt-1.5 text-muted-foreground line-clamp-2 leading-relaxed">
                                                    {strategy.description ||
                                                        "Investment strategy designed to help you achieve your financial goals."}
                                                </p>
                                            </div>

                                            <div className="flex justify-center items-center bg-primary/10 rounded-lg size-8 md:size-9 xl:size-10 shrink-0">
                                                <Chart2 className="size-4 xl:size-5 text-primary md:size:4.5" variant="Bold" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* ROI Highlight */}
                                    <div className="bg-primary/[0.04] mx-5 md:mx-6 px-4 py-3.5 border border-primary/10 rounded-xl">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
                                                    Expected ROI
                                                </p>

                                                <p className="mt-0.5 font-bold text-primary text-xl md:text-2xl xl:text-3xl">
                                                    {strategy.roi}%
                                                </p>
                                            </div>

                                            <Chart2 className="size-5 md:size-5.5 xl:size-6 text-primary/50" variant="Bold" />
                                        </div>
                                    </div>

                                    {/* Metrics */}
                                    <div className="space-y-4 p-4 md:p-5 xl:p-6">
                                        <div className="flex justify-between items-center gap-4">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex justify-center items-center bg-muted rounded-md size-8 md:size-9 xl:size-10">
                                                    <Money2 className="size-4 md:size-4.5 xl:size-5 text-muted-foreground" />
                                                </div>

                                                <div>
                                                    <p className="text-[11px] text-muted-foreground">
                                                        Investment Range
                                                    </p>

                                                    <p className="font-medium text-foreground smallText">
                                                        {formatCurrency(strategy.minValue)}{" "} –{" "}
                                                        {formatCurrency(strategy.maxValue)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-center gap-4">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex justify-center items-center bg-muted rounded-md size-8 md:size-9 xl:size-10">
                                                    <Clock className="size-4 md:size-4.5 xl:size-5 text-muted-foreground" />
                                                </div>

                                                <div>
                                                    <p className="text-[11px] text-muted-foreground">
                                                        Duration
                                                    </p>

                                                    <p className="font-medium text-foreground smallText">
                                                        {strategy.durationDays}{" "}
                                                        {strategy.durationDays === 1 ? "day" : "days"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* CTA */}
                                    <div className="mt-auto p-5 md:p-6 pt-0">
                                        <Link
                                            to="/stakes"
                                            search={{
                                                plan: strategy.title,
                                            }}
                                            className="group/cta flex justify-center items-center gap-2 bg-primary hover:bg-primary/90 px-4 py-2.5 rounded-lg w-full font-medium text-primary-foreground text-sm transition-colors"
                                        >
                                            Select Strategy

                                            <ArrowRight2
                                                size={16}
                                                className="transition-transform group-hover/cta:translate-x-0.5"
                                            />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}

                {/* Background fetching indicator */}
                {isFetching && !isLoading && (
                    <div className="flex justify-center mt-5">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs">
                            <div className="border-2 border-primary border-t-transparent rounded-full size-3.5 animate-spin" />
                            Updating strategies...
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
};

export default Index;