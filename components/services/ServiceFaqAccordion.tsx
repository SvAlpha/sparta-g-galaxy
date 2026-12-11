'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type ServiceFaq = {
  question: string;
  answer: string;
};

type ServiceFaqGroup = {
  id: string;
  title: string;
  faqs: readonly ServiceFaq[];
};

type Props = {
  faqs?: readonly ServiceFaq[];
  groups?: readonly ServiceFaqGroup[];
  idPrefix?: string;
};

export default function ServiceFaqAccordion({ faqs = [], groups, idPrefix = 'service-faq' }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  let index = 0;

  function renderFaq(faq: ServiceFaq, faqIndex: number) {
    const isOpen = openIndex === faqIndex;
    const panelId = `${idPrefix}-panel-${faqIndex}`;

    return (
      <div key={faq.question} className="border-b border-gold-500/30">
        <h3>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => setOpenIndex(isOpen ? null : faqIndex)}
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
  }

  return (
    <div className="mt-10 border-t border-gold-500/30">
      {groups
        ? groups.map((group) => (
            <section key={group.id} id={`${idPrefix}-${group.id}`} className="scroll-mt-24">
              <h2 className="border-b border-gold-500/30 py-7 font-display text-2xl font-medium text-navy-950 sm:text-3xl">
                {group.title}
              </h2>
              {group.faqs.map((faq) => renderFaq(faq, index++))}
            </section>
          ))
        : faqs.map((faq) => renderFaq(faq, index++))}
    </div>
  );
}
