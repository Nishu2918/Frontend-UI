import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Albertson AI Agent Builder?",
    answer: "Albertson is a self-serve platform for building and deploying conversational AI agents and automated workflows.",
  },
  {
    question: "How do I create my first workflow?",
    answer: "Navigate to the Dashboard and use the Playground to start building your workflow, or choose from our pre-built templates.",
  },
  {
    question: "Can I duplicate existing workflows?",
    answer: "Yes, use the 3-dot menu on any workflow card and select 'Duplicate' to create a copy.",
  },
  {
    question: "What happens when I archive a workflow?",
    answer: "Archived workflows are moved to a separate section and are no longer active, but can be restored at any time.",
  },
  {
    question: "How do I activate a workflow?",
    answer: "Use the toggle switch on the workflow card or in the Playground editor to activate/deactivate workflows.",
  },
];

export default function FAQs() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Frequently Asked Questions</h1>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
              <AccordionTrigger className="text-left font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
