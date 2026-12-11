'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type ServiceFaq = {
  question: string;
  answer: string;
};

export default function ServiceFaqAccordion({ faqs }: { faqs: ServiceFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mt-10 border-t border-gold-500/30">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `service-faq-panel-${index}`;

        return (
          <div key={faq.question} className="border-b border-gold-500/30">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-14 w-full items-center justify-between gap-5 py-4 text-start font-display text-xl font-medium text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 sm:text-2xl"
              >
                {faq.question}
                <ChevronDown
                  aria-hidden
                  className={`h-5 w-5 shrink-0 text-gold-700 transition-transform duration-200 motion-reduce:transition-none${isOpen ? ' rotate-180' : ''}`}
                />
              </button>
            </h3>
            <div id={panelId} hidden={!isOpen} className="pb-5 pe-8 text-sm leading-relaxed text-light-body sm:text-base">
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
