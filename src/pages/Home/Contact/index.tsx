// Components
import ContactForm from "./ContactForm";
import SectionHeading from "@/components/SectionHeading";

// Assets
import { COMPANY } from "@/assets";

export default function Contact() {
    return (
        <section className="gap-16 grid lg:grid-cols-12 bodyClass">
            <div className="lg:col-span-5">
                <SectionHeading
                    eyebrow="Direct Terminal"
                    title="Speak with Geneva."
                    body="No call centres, no ticket queues. Messages reach the desk that operates the infrastructure."
                />
                <div className="mt-12 border-t hairline">
                    {[
                        ["Support email", COMPANY.email, `mailto:${COMPANY.email}`],
                        ["WhatsApp", COMPANY.whatsapp, COMPANY.whatsappHref],
                    ].map(([k, v, href]) => (
                        <div key={k} className="py-6 border-b hairline">
                            <div className="text-muted-foreground smallText">{k}</div>
                            <a href={href} className="block mt-1 font-heading text-primary text-lg md:text-xl xl:text-2xl hover:underline">{v}</a>
                        </div>
                    ))}
                    <div className="py-6 border-b hairline">
                        <div className="text-muted-foreground smallText">Global headquarters</div>
                        <div className="mt-1">{COMPANY.hq}</div>
                    </div>
                    <div className="py-6">
                        <div className="text-muted-foreground smallText">Legal entity</div>
                        <div className="mt-1">{COMPANY.legal} · {COMPANY.reg}</div>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-7 lg:pl-8">
                <ContactForm />
            </div>
        </section>
    );
}