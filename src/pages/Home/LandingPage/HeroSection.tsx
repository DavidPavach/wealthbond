import { Link } from "@tanstack/react-router";

// Icons
import { ArrowRight3 } from "iconsax-reactjs";

export default function HeroSection() {
    return (
        <section className="relative grid-pattern overflow-hidden">
            <div className="items-center gap-16 lg:gap-12 grid lg:grid-cols-12 mx-auto px-6 md:px-8 xl:px-10 py-40 md:py-48 xl:py-52 max-w-screen-2xl">
                <div className="lg:col-span-7">
                    <div className="text-primary eyebrow">Future-Proof Digital Asset Staking</div>
                    <h1 className="mt-8 font-heading text-[3rem] sm:text-[4rem] xl:text-[5.25rem] leading-[1.02]">
                        The New Standard of
                        <br />
                        Digital Asset
                        <br />
                        <span className="text-glow text-primary">Sovereignty</span>
                    </h1>
                    <p className="mt-8 max-w-xl text-muted-foreground leading-relaxed">
                        Wealth-bond Finance operates secure Swiss infrastructure for digital asset staking and automated reward
                        generation — empowering you to maximise asset utility through audited validation networks and dynamic
                        allocation strategies.
                    </p>
                    <div className="flex items-center gap-4 mt-10">
                        <Link
                            to="/create" search={{ ref: undefined }}
                            className="inline-flex items-center gap-2 bg-primary px-4 md:px-6 xl:px-8 py-4 rounded-full font-semibold text-primary-foreground hover:scale-[1.02] transition-transform duration-200 smallText"
                        >
                            Get Started <ArrowRight3 className="size-3 md:size-3.5 xl:size-4" />
                        </Link>
                        <Link
                            to="/infrastructure"
                            className="inline-flex items-center px-4 md:px-6 xl:px-8 py-4 border border-foreground/25 hover:border-primary rounded-full font-semibold hover:text-primary duration-200"
                        >
                            View Network Data
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-5">
                    <div className="relative p-2 border hairline">
                        <img
                            src="hero.png"
                            alt="Macro detail of a Swiss mechanical movement in bronze and silver"
                            className="w-full h-[420px] lg:h-[560px] object-cover"
                        />
                        <div className="right-6 bottom-6 left-6 absolute bg-background/80 backdrop-blur-md p-5 border hairline">
                            <div className="text-primary eyebrow">Network Uptime</div>
                            <div className="mt-2 font-heading text-2xl md:text-3xl xl:text-4xl">99.96%</div>
                            <div className="text-muted-foreground smallText">Trailing twelve months across all validation nodes</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}