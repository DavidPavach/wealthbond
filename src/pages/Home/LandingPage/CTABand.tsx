import { Link } from "@tanstack/react-router";

// Assets
import { COMPANY } from "@/assets";

export default function CtaBand() {
    return (
        <section className="border-t hairline">
            <div className="flex lg:flex-row flex-col justify-between lg:items-end gap-10 bodyClass">
                <div>
                    <h2 className="max-w-xl font-heading text-3xl md:text-4xl xl:text-5xl">Begin with a single allocation.</h2>
                    <p className="mt-6 max-w-lg text-muted-foreground">
                        Speak with our Geneva desk, or open a strategy directly. Support responds on WhatsApp within business hours.
                    </p>
                </div>
                <div className="flex flex-wrap gap-4">
                    <Link to="/strategy" className="bg-primary px-8 py-4 rounded-full font-semibold text-primary-foreground hover:scale-[1.02] transition-transform smallText">
                        Explore Strategies
                    </Link>
                    <a href={COMPANY.whatsappHref} target="_blank" rel="noreferrer" className="px-8 py-4 border border-foreground/25 hover:border-primary rounded-full font-semibold hover:text-primary smallText">
                        Message the desk
                    </a>
                </div>
            </div>
        </section>
    );
}