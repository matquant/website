import { useState } from 'react';
import { faqs } from '../data/content';
import { Section } from './ui/Section';
import { Plus, Minus } from 'lucide-react';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" className="pb-32 border-t border-white/5">
      <div className="grid md:grid-cols-12 gap-16">
        <div className="md:col-span-4">
          <div className="sticky top-32">
            <h2 className="text-4xl font-bold mb-8 tracking-tight text-white">
              Frequently asked questions
            </h2>
            <div className="w-12 h-1 bg-primary mb-12"></div>
            <p className="text-muted text-sm leading-relaxed font-sans">
              Have a question we haven’t answered? Email the board at{' '}
              <a
                href="mailto:MAT--board@umich.edu"
                className="text-white border-b border-white/20 hover:border-primary hover:text-primary transition-colors"
              >
                MAT--board@umich.edu
              </a>
              .
            </p>
          </div>
        </div>

        <div className="md:col-span-8 space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-white/5 transition-colors duration-200 ${openIndex === index ? 'bg-surface/50 border-primary/20' : 'bg-transparent hover:bg-surface/30'}`}
            >
              <button
                id={index === 0 ? 'recruitment' : undefined}
                aria-expanded={openIndex === index}
                aria-controls={'answer-' + index}
                className="w-full flex justify-between items-center gap-4 p-6 text-left group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`text-lg font-bold transition-colors ${openIndex === index ? 'text-primary' : 'text-white group-hover:text-primary/80'}`}>
                  {faq.question}
                </span>
                <span className={`transition-transform duration-200 ${openIndex === index ? 'rotate-180 text-primary' : 'text-muted'}`}>
                  {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              
              <div id={'answer-' + index} hidden={openIndex !== index} className="px-6 pb-6">
                <p className="text-muted leading-relaxed font-sans max-w-2xl">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
