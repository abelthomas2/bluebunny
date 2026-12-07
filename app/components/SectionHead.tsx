import type { ReactNode } from 'react';
import s from './Section.module.css';

type SectionHeadProps = {
  title: string;
  /** The line under the headline, for sections that have one. */
  intro?: ReactNode;
};

/** The centered heading block of a home page section: the short Apron Blue rule, the headline and its line. */
export default function SectionHead({ title, intro }: SectionHeadProps) {
  return (
    <header className={s.head}>
      <div className={s.rule} aria-hidden="true" />
      <h2 className={s.title}>{title}</h2>
      {intro ? <p className={s.intro}>{intro}</p> : null}
    </header>
  );
}
