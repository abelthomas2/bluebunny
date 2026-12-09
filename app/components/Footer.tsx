import Image from 'next/image';
import TrackedLink from '@/app/components/TrackedLink';
import { PHONE_DISPLAY, PHONE_TEL, SUPPORT_HOURS } from '@/app/lib/brand';
import s from './Footer.module.css';

const EMAIL = 'hello@gobluebunny.com';

/** The footer, from the design file (Blue Bunny design board): who we are, how to reach us, and three things to read. */
export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.columns}>
          <div className={s.brand}>
            <div className={s.by}>
              <Image src="/blue-bunny-head.svg" alt="" width={38} height={46} unoptimized className={s.head} />
              <div>
                <p className={s.name}>Blue Bunny Turnover Services</p>
                <p className={s.tagline}>Every turn, on the record.</p>
              </div>
            </div>
            <p className={s.areas}>
              Vacation rental turnovers in the Orlando / Disney corridor, including Kissimmee, Davenport, ChampionsGate,
              Four Corners, Lake Buena Vista, International Drive, and surrounding areas.
            </p>
          </div>

          <div className={s.column}>
            <h2 className={s.heading}>Contact</h2>
            <ul className={s.links}>
              <li>
                <TrackedLink href={PHONE_TEL} event="cta_call_tap" eventProps={{ location: 'footer' }}>
                  {`Call or text ${PHONE_DISPLAY}`}
                </TrackedLink>
              </li>
              <li>
                <TrackedLink href={`mailto:${EMAIL}`} event="cta_email_tap" eventProps={{ location: 'footer' }}>
                  {EMAIL}
                </TrackedLink>
              </li>
              <li className={s.quiet}>{SUPPORT_HOURS}</li>
            </ul>
          </div>

          <div className={s.column}>
            <h2 className={s.heading}>See for yourself</h2>
            <ul className={s.links}>
              <li>
                <TrackedLink href="/samplereport" event="sample_report_tap" eventProps={{ location: 'footer' }}>
                  Sample turnover report
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="/sop.pdf"
                  target="_blank"
                  rel="noopener"
                  event="pdf_download"
                  eventProps={{ location: 'footer' }}
                >
                  Read the SOP
                </TrackedLink>
              </li>
              <li>
                <a href="/privacy">Privacy policy</a>
              </li>
            </ul>
          </div>
        </div>

        <p className={s.legal}>2026 Blue Bunny Turnover Services LLC · Orlando, Florida</p>
      </div>
    </footer>
  );
}
