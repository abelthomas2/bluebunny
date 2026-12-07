import type { Metadata } from 'next';
import NavBar from '@/app/components/NavBar';
import Hero from '@/app/components/Hero';
import GuestFirst from '@/app/components/GuestFirst';
import Reporting from '@/app/components/Reporting';
import WhatYouGet from '@/app/components/WhatYouGet';
import Process from '@/app/components/Process';
import Pricing from '@/app/components/Pricing';
import Team from '@/app/components/Team';
import Reviews from '@/app/components/Reviews';
import HowItStarts from '@/app/components/HowItStarts';
import Faq from '@/app/components/Faq';
import Closing from '@/app/components/Closing';
import Footer from '@/app/components/Footer';
import ActionBar from '@/app/components/ActionBar';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/app/lib/siteMetadata';
import { geistMono } from '@/app/lib/fonts';

// The home page. Every section is its own component in app/components, built from the design file
// (Blue Bunny design board) and saying the same thing word for word. The old home page is kept at /oldhome.

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export default function TurnoverCleaningPage() {
  return (
    <div className={`min-h-screen bg-[#0C1014] ${geistMono.variable}`}>
      <NavBar />

      <main className="bg-white">
        {/* Vacation rental cleaning that reports back: the hero and the pilot form */}
        <Hero />
        {/* You should not hear it from the guest first */}
        <GuestFirst />
        {/* A report, not a folder of photos */}
        <Reporting />
        {/* Everything you need to stop babysitting turnovers */}
        <WhatYouGet />
        {/* What happens on every single turn */}
        <Process />
        {/* Price any turn yourself */}
        <Pricing />
        {/* A vetted team that protects your brand */}
        <Team />
        {/* Rated on Google: what clients wrote */}
        <Reviews />
        {/* Your first turns within 72 hours */}
        <HowItStarts />
        {/* Questions managers ask before the first turn */}
        <Faq />
        {/* Try us on 3 to 5 doors */}
        <Closing />
      </main>

      <Footer />

      {/* Phones and tablets: "Start a pilot" and "Call or text" along the bottom once the hero has scrolled away */}
      <ActionBar />
    </div>
  );
}
