// file: components/public/FAQSection.tsx
'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQ { question: string; answer: string; }

export default function FAQSection({ faqs, title = 'Frequently Asked Questions' }: { faqs: FAQ[]; title?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div>
      <h2 className="font-semibold text-lg mb-4">{title}</h2>
      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-dark-700 rounded-lg overflow-hidden">
            <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-dark-800/50 transition-colors">
              <span className="font-medium text-sm pr-4">{faq.question}</span>
              <ChevronDown className={`h-4 w-4 text-dark-400 shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === i && (
              <div className="px-4 pb-3 text-sm text-dark-300">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
