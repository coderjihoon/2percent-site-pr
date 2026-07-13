"use client";

import { useState } from "react";

type Faq = {
  question: string;
  answer: string;
};

export default function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index}`;

        return (
          <article key={faq.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-6 pt-7 text-left text-base font-medium transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:pt-9 md:text-lg ${
                  isOpen ? "pb-1 md:pb-2" : "pb-7 md:pb-9"
                }`}
              >
                <span>{faq.question}</span>
                <span
                  className="text-xl font-normal leading-none text-foreground-muted"
                  aria-hidden="true"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            {isOpen ? (
              <div id={answerId} className="pb-5">
                <p className="max-w-3xl text-sm leading-7 text-foreground-muted md:text-base md:leading-8">
                  {faq.answer}
                </p>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
