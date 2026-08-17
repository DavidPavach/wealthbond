import { Link } from "@tanstack/react-router";

// Assets and Components
import { COMPANY } from "@/assets";
import { ThemeToggle } from "./ThemeToggle";
import Logo from "./Logo";

const cols = [
    {
        title: "Infrastructure",
        links: [
            { label: "Strategies", to: "/strategies" },
            { label: "Validation Nodes", to: "/infrastructure" },
            { label: "Security Standards", to: "/infrastructure" },
        ],
    },
    {
        title: "Governance",
        links: [
            { label: "About Us", to: "/about" },
            { label: "Legal & Disclosures", to: "/legal" },
            { label: "Compliance", to: "/legal" },
        ],
    },
];

export default function Footer() {
    return (
        <footer className="border-t hairline">
            <div className="gap-12 grid md:grid-cols-2 lg:grid-cols-4 mx-auto px-4 md:px-6 lg:px-8 xl:px-10 py-20 max-w-screen-2xl">
                <section>
                    <div className="flex items-center gap-x-1">
                        <Logo classNames="size-6 md:size-7 xl:size-8" />
                        <div className="font-heading text-xl md:text-2xl xl:text-3xl">Wealth-bond Finance</div>
                    </div>
                    <p className="mt-5 mb-2 text-muted-foreground leading-relaxed">
                        {COMPANY.legal}
                        <br />
                        {COMPANY.hq}
                        <br />
                        Reg: {COMPANY.reg}
                    </p>
                    <ThemeToggle />
                </section>

                {cols.map((c) => (
                    <div key={c.title}>
                        <h3 className="text-primary eyebrow">{c.title}</h3>
                        <ul className="space-y-3 mt-6">
                            {c.links.map((l) => (
                                <li key={l.label}>
                                    <Link to={l.to} className="text-muted-foreground hover:text-foreground">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div>
                    <h3 className="text-primary eyebrow">Connect</h3>
                    <ul className="space-y-3 mt-6">
                        <li>
                            <a href={`mailto:${COMPANY.email}`} className="text-muted-foreground hover:text-foreground">
                                {COMPANY.email}
                            </a>
                        </li>
                        <li>
                            <a href={COMPANY.whatsappHref} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                                WhatsApp {COMPANY.whatsapp}
                            </a>
                        </li>
                        <li>
                            <Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact Terminal</Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t hairline">
                <div className="gap-8 grid md:grid-cols-2 mx-auto px-4 md:px-6 lg:px-8 xl:px-10 py-10 max-w-screen-2xl">
                    <p className="text-[11px] text-muted-foreground/80 md:text-xs xl:text-sm leading-relaxed">
                        Digital asset staking involves technological and network risk. Reward rates are variable, are not
                        guaranteed, and are determined by the underlying validation networks rather than by Wealth-bond Finance.
                        Past reward generation is not indicative of future distribution.
                    </p>
                    <p className="text-[11px] text-muted-foreground/80 md:text-xs xl:text-sm leading-relaxed">
                        {COMPANY.legal} is registered in Geneva, Switzerland under {COMPANY.reg} and operates infrastructure
                        audited under ISO/IEC 27001 for Digital Asset Security Management. Access to allocations may be
                        restricted in certain jurisdictions. © {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}