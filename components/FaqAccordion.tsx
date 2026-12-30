"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FaqAccordion({ items }: { items: string[][] }) {
  return (
    <Accordion type="single" collapsible className="border-b border-ink/10">
      {items.map(([q, a], i) => (
        <AccordionItem key={q} value={`${i}-${q}`}>
          <AccordionTrigger>{q}</AccordionTrigger>
          <AccordionContent>{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
