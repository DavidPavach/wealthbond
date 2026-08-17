type SectionProps = {
    eyebrow: string;
    title: string;
    body: string;
    align?: string;
}
export default function SectionHeading({ eyebrow, title, body, align = "left" }: SectionProps) {
    return (
        <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
            {eyebrow && <div className="text-primary eyebrow">{eyebrow}</div>}
            <h2 className="mt-5 font-heading lg:text-[3.5rem] xl:text-[4rem] text-3xl sm:text-4xl md:text-5xl">{title}</h2>
            {body && <p className="mt-6 text-muted-foreground leading-relaxed">{body}</p>}
        </div>
    );
}