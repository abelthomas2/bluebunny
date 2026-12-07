// The homepage FAQ, in the order and the words of the design file (Blue Bunny design board).
// The same list feeds the questions on the page (app/components/Faq.tsx) and the FAQ data search engines read
// (app/layout.tsx), so the two cannot drift apart.

export type FaqItem = { question: string; answer: string };

export const faqItems: FaqItem[] = [
  {
    question: "How do I know the turnover is done?",
    answer:
      "You get a confirmation as soon as the specialist locks up, then the full report within 30 minutes. No more texting your cleaner to ask if they are finished.",
  },
  {
    question: "Do you specialize in short-term rental properties?",
    answer:
      "Yes — most of our clients are Airbnb and VRBO hosts managing multiple properties across the Orlando area. We built our process specifically around short-term rental turnovers: tight windows, back-to-back guests, and documentation.",
  },
  {
    question: "What’s your service area?",
    answer:
      "We cover a roughly 30-mile radius from Orlando, including the Disney corridor, Kissimmee, Davenport, ChampionsGate, Four Corners, Lake Buena Vista, and surrounding areas. If you manage properties in this zone, we can almost certainly reach them.",
  },
  {
    question: "What if I’m not happy with a clean?",
    answer:
      "Send us photos before the next guest checks in, and within 24 hours of the report. If the turn was not guest-ready, we reclean it at no charge. If we cannot get there before check-in, we credit 50% of that turn's price on your next invoice.",
  },
  {
    question: "Do you integrate with PMS platforms?",
    answer:
      "We work with any platform that supports iCal export, including Guesty, Hostaway, Hospitable, Lodgify, OwnerRez, and direct Airbnb/VRBO calendars. During setup, we’ll walk through the integration with your specific system.",
  },
  {
    question: "Can you handle same-day turnovers?",
    answer:
      "Yes. Same-day turns are completed within 3.5 hours of the scheduled start. On properties with more than 3 bedrooms we send a team (a $50 Team Clean fee applies) so the unit is guest-ready by check-in.",
  },
  {
    question: "How do you document damage or missing items?",
    answer:
      "Every service includes a structured photo, damage, and inventory report with timestamped before/after photos — a complete paper trail for every clean.",
  },
  {
    question: "How far in advance do I need to schedule?",
    answer:
      "You don’t. We sync directly with your PMS or calendar, so cleans are automatically queued as soon as a guest books. There’s nothing to schedule manually. For one-off deep cleans or onboarding setup, we prefer 48 hours notice when possible, but same-day service is available.",
  },
  {
    question: "What happens if a guest checks out late or checks in early?",
    answer:
      "We notify you as soon as our cleaner arrives and encounters the situation. We’ll adjust the cleaning window and keep you updated in real time. If the delay means the turn can’t be completed before check-in, we’ll flag it immediately so your team can coordinate with the incoming guest.",
  },
  {
    question: "Do you bring supplies?",
    answer:
      "Yes. Our cleaners bring all their own tools and cleaning products. If you would like us to supply and restock guest consumables (soaps, paper goods, dish and laundry pods, trash liners), the Blue Bunny Consumables Program is $7 plus $4 per full bathroom and $2 per half bathroom, per turn. Client-supplied consumables are restocked at no extra charge.",
  },
  {
    question: "Do you handle linens?",
    answer:
      "Yes. In-unit linen wash and reset is included with every standard clean, using the property's washer and dryer. If there is no working washer or dryer, or the turn is same-day on a property with more than 3 bedrooms, we handle offsite laundry: a $20 handling fee, the laundry's charges at cost, and $1 per mile beyond ten miles.",
  },
];
