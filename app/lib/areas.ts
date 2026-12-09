// Where Blue Bunny works, stated in one place (Abel, Dec 9, 2026: "Name every town in the greater Orlando area").
// The FAQ answer (app/lib/faq.ts) and the data search engines read (app/layout.tsx) are both built from these lists,
// so the site cannot say two different things about its service area.

/** The Disney corridor, where most vacation rentals are. Davenport is in Polk County and Four Corners spans four counties; the rest are in Orange and Osceola. */
export const CORRIDOR_TOWNS = ['Kissimmee', 'Davenport', 'ChampionsGate', 'Four Corners', 'Lake Buena Vista', 'Bay Lake', 'Celebration', 'Reunion', 'International Drive'];

/** Every other city and town in Orange, Osceola, Seminole and Lake counties. */
export const OTHER_TOWNS = [
  'Altamonte Springs', 'Apopka', 'Astatula', 'Belle Isle', 'Casselberry', 'Clermont', 'Eatonville', 'Edgewood', 'Eustis', 'Fruitland Park', 'Groveland',
  'Howey-in-the-Hills', 'Lady Lake', 'Lake Mary', 'Leesburg', 'Longwood', 'Maitland', 'Mascotte', 'Minneola', 'Montverde', 'Mount Dora', 'Oakland',
  'Ocoee', 'Orlando', 'Oviedo', 'St. Cloud', 'Sanford', 'Tavares', 'Umatilla', 'Windermere', 'Winter Garden', 'Winter Park', 'Winter Springs',
];

const listing = (names: string[]) => `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

export const SERVICE_AREA_ANSWER =
  `We serve all of greater Orlando. In the Disney corridor: ${listing(CORRIDOR_TOWNS)}. ` +
  `And every other town in Orange, Osceola, Seminole and Lake counties: ${listing(OTHER_TOWNS)}.`;

/** Orlando first, then the corridor, then the rest. */
export const SERVICE_AREA_TOWNS = ['Orlando', ...CORRIDOR_TOWNS, ...OTHER_TOWNS.filter((town) => town !== 'Orlando')];
