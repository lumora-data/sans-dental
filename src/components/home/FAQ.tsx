import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Faites-vous les extractions dentaires ?",
    answer: "Oui, le cabinet peut prendre en charge les extractions selon l’état de la dent et la situation du patient."
  },
  {
    question: "Proposez-vous des prothèses dentaires ?",
    answer: "Oui, SAN’S DENTAL accompagne les patients qui ont besoin de remplacer une ou plusieurs dents."
  },
  {
    question: "Faites-vous les implants dentaires ?",
    answer: "Oui, le cabinet accompagne les patients pour les solutions d’implants dentaires."
  },
  {
    question: "Peut-on venir pour une douleur dentaire ?",
    answer: "Oui, vous pouvez contacter le cabinet pour une consultation en cas de douleur dentaire."
  },
  {
    question: "Où est situé SAN’S DENTAL ?",
    answer: "Le cabinet est situé à Ngaoundéré, adresse : 8HCR+473, Ngaoundéré."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Questions fréquentes</h2>
          <p className="text-slate-600">
            Trouvez les réponses aux questions les plus courantes sur nos services et notre cabinet.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-slate-200">
              <AccordionTrigger className="text-left font-semibold text-slate-800 hover:text-teal-600">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
