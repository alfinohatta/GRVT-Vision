'use client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface FaqSectionProps {
  content?: string;
}

const parseFaq = (text: string) => {
  if (!text) return [];
  const qaPairs: { question: string; answer: string }[] = [];
  const questions = text.split(/\n?Q:/).filter(Boolean);
  for (const q of questions) {
    const parts = q.split(/\n?A:/);
    if (parts.length === 2) {
      qaPairs.push({
        question: parts[0].trim(),
        answer: parts[1].trim(),
      });
    }
  }
  return qaPairs;
};

export function FaqSection({ content }: FaqSectionProps) {
  const faqs = parseFaq(content || '');

  return (
    <section id="faq" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          {faqs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground whitespace-pre-line">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="text-center text-muted-foreground">FAQs are being loaded...</p>
          )}
        </div>
      </div>
    </section>
  );
}
