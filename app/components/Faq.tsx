'use client';

import { useState } from 'react';
import { Icon } from '@/app/components/BrandIcons';
import SectionHead from '@/app/components/SectionHead';
import { track } from '@/app/lib/analytics';
import { faqItems } from '@/app/lib/faq';
import frame from './Section.module.css';
import s from './Faq.module.css';

/** How many questions show before "Show more". */
const FIRST = 5;

/** "Questions managers ask before the first turn": one answer open at a time, the first five questions to start. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [all, setAll] = useState(false);
  const shown = all ? faqItems : faqItems.slice(0, FIRST);
  const more = faqItems.length - FIRST;

  const toggle = (index: number) => {
    if (open !== index) track('faq_open', { question: faqItems[index].question });
    setOpen(open === index ? null : index);
  };

  const toggleAll = () => {
    if (!all) track('faq_show_more');
    else if (open !== null && open >= FIRST) setOpen(null);
    setAll(!all);
  };

  return (
    <section id="faq" className={`${frame.section} ${frame.white}`}>
      <div className={frame.inner}>
        <SectionHead title="Questions managers ask before the first turn" />

        <div className={s.list}>
          {shown.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question} className={isOpen ? `${s.item} ${s.itemOpen}` : s.item}>
                <h3 className={s.question}>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    className={s.head}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span>{item.question}</span>
                    <span className={s.icon} aria-hidden="true">
                      <Icon name={isOpen ? 'minus' : 'plus'} size={16} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>
                {isOpen ? (
                  <p id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={s.answer}>
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        {more > 0 ? (
          <div className={s.tail}>
            <button type="button" className={s.more} aria-expanded={all} onClick={toggleAll}>
              <span>{all ? 'Show fewer questions' : `Show ${more} more questions`}</span>
              <Icon name="down" size={16} className={all ? s.up : undefined} />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
