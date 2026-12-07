'use client';

import { useEffect, useState } from 'react';
import TrackedLink from '@/app/components/TrackedLink';
import { FORM_ANCHOR, PHONE_TEL, TOP_ANCHOR } from '@/app/lib/brand';
import s from './ActionBar.module.css';

/**
 * The action bar on phones and tablets, from the design file: "Start a pilot" and "Call or text" along the bottom of
 * the screen once the hero (which has the same two buttons and the form) has scrolled away. It steps aside again when
 * the closing section or the footer is on screen, so it never covers them or doubles their buttons.
 * Parts of the page that should hide it carry data-action-bar="hide".
 */
export default function ActionBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(TOP_ANCHOR);
    if (!hero || !('IntersectionObserver' in window)) return;
    const onScreen = new Set<Element>();
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      });
      setShow(onScreen.size === 0);
    });
    watcher.observe(hero);
    document.querySelectorAll('[data-action-bar="hide"]').forEach((el) => watcher.observe(el));
    return () => watcher.disconnect();
  }, []);

  const tab = show ? 0 : -1;
  return (
    <div className={show ? `${s.bar} ${s.show}` : s.bar} aria-hidden={!show}>
      <TrackedLink
        href={FORM_ANCHOR}
        className={`${s.button} ${s.primary}`}
        tabIndex={tab}
        event="cta_onboarding_tap"
        eventProps={{ location: 'action_bar' }}
      >
        Start a pilot
      </TrackedLink>
      <TrackedLink
        href={PHONE_TEL}
        className={`${s.button} ${s.secondary}`}
        tabIndex={tab}
        event="cta_call_tap"
        eventProps={{ location: 'action_bar' }}
      >
        Call or text
      </TrackedLink>
    </div>
  );
}
