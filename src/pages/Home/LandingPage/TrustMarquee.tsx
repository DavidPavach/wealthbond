import { COMPANY } from "@/assets";

const line = `${COMPANY.legal}  •  Registered in Geneva: ${COMPANY.reg}  •  ${COMPANY.cert}  •  ${COMPANY.hq}  •  `;

export default function TrustMarquee() {
    return (
        <div className="bg-card py-4 border-y overflow-hidden hairline">
            <div className="flex w-max whitespace-nowrap animate-marquee">
                {[0, 1].map((i) => (
                    <span key={i} className="pr-8 text-muted-foreground/70 eyebrow">
                        {line.repeat(3)}
                    </span>
                ))}
            </div>
        </div>
    );
}