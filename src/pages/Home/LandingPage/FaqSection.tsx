// Components
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
  {
    q: "What exactly happens to my digital assets after allocation?",
    a: "Assets are deployed into validation nodes operated inside our audited Swiss facilities. They remain attributable to your allocation at all times and are never rehypothecated or lent to third parties.",
  },
  {
    q: "How are rewards generated and settled?",
    a: "Rewards originate from the underlying validation networks for securing and confirming network activity. Wealth-bond Finance settles the distribution to your allocation balance daily, with a full ledger available in your dashboard.",
  },
  {
    q: "Can I withdraw before the allocation term ends?",
    a: "Each strategy carries a defined term reflecting the unbonding period of its validation networks. Early release requests are processed at the end of the network's unbonding window, typically within seven days.",
  },
  {
    q: "What does ISO/IEC 27001 certification cover?",
    a: "Our Digital Asset Security Management System — key custody, node operation, access control, and incident response — is audited against ISO/IEC 27001 by an independent assessor, with annual surveillance reviews.",
  },
  {
    q: "Which entity holds the contractual relationship?",
    a: "Wealth-bond Global Technologies S.A., registered in Geneva, Switzerland under CHE-192.483.710, with headquarters at 15 Rue du Rhône, 1204 Geneva.",
  },
];

export default function FaqSection() {
  return (
    <section className="gap-16 grid lg:grid-cols-12 bodyClass">
      <div className="lg:col-span-5">
        <SectionHeading eyebrow="Clarifications" title="Questions of substance." body="Direct answers on custody, settlement, and governance." />
      </div>
      <div className="lg:col-span-7">
        <Accordion type="single" collapsible className="border-t hairline">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b hairline">
              <AccordionTrigger className="py-6 font-semibold text-left hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-muted-foreground leading-relaxed smallText">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}