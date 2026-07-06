import type { AreaPageContent } from "./service-content";

type MangaloreAreaFact = {
  name: string;
  pincode: string;
  slug: string;
  building: string;
  access: string;
  surface: string;
};

type MangaloreAreaCopy = Omit<
  AreaPageContent,
  "serviceSlug" | "locationSlug"
>;

const mangaloreAreas: MangaloreAreaFact[] = [
  {
    name: "Kadri",
    pincode: "575002",
    slug: "kadri",
    building: "apartments, independent homes, and tree-facing balconies",
    access: "balcony fronts, window openings, and shaded ledges near busy roads",
    surface: "painted walls, concrete balcony edges, and metal railing frames",
  },
  {
    name: "Bejai",
    pincode: "575004",
    slug: "bejai",
    building: "family flats, rental homes, and apartment balconies",
    access: "utility corners, open railings, service ducts, and window gaps",
    surface: "tiled balcony edges, plaster walls, and railing posts",
  },
  {
    name: "Kankanady",
    pincode: "575002",
    slug: "kankanady",
    building: "homes, commercial-side flats, clinics, and upper-floor openings",
    access: "road-facing balconies, ledges, AC areas, and compact terrace edges",
    surface: "painted masonry, parapets, grills, and narrow ledge lines",
  },
  {
    name: "Hampankatta",
    pincode: "575001",
    slug: "hampankatta",
    building: "central-area apartments, offices, and shop-top homes",
    access: "visible ledges, sign-side edges, compact balconies, and windows",
    surface: "older plaster, signboard frames, parapets, and metal grills",
  },
  {
    name: "Surathkal",
    pincode: "575014",
    slug: "surathkal",
    building: "coastal homes, apartments, terraces, and hostel-side buildings",
    access: "wind-exposed balconies, roof edges, play corners, and parapets",
    surface: "outdoor concrete, railing posts, painted walls, and open parapets",
  },
];

const areaLine = (area: MangaloreAreaFact) =>
  `${area.name}, Mangalore ${area.pincode}`;

const quoteDetail = (area: MangaloreAreaFact) =>
  `Mention ${area.name}, ${area.pincode}, the floor level, and whether the opening faces road, trees, sea breeze, or a service shaft.`;

const servicePages: Record<
  string,
  (area: MangaloreAreaFact) => MangaloreAreaCopy
> = {
  "balcony-safety-nets": (area) => ({
    title: `Balcony safety net installation in ${area.name}, Mangalore`,
    description: `Balcony safety nets in ${area.name}, Mangalore for apartments, family homes, rental flats, pet balconies, and open railing gaps.`,
    intro: [
      `If you are searching for balcony safety nets near me in ${area.name}, the first thing to check is the exact railing gap and side return, not only the balcony width.`,
      `${area.name} balcony net installation is useful for ${area.building}, especially where children, pets, plants, or daily clothes drying bring people close to the railing.`,
      `We plan the net around ${area.access} so the finish stays tight without making the balcony difficult to clean or use.`,
    ],
    areaNotes: [
      `Useful for balcony safety net installation in ${areaLine(area)} where open railings or side gaps need a measured close.`,
      `Fixing is chosen after checking ${area.surface}, so the net does not depend on weak plaster or loose railing sections.`,
      "Transparent netting can keep the balcony lighter from view while still closing everyday safety gaps.",
    ],
    imageCaption: `${area.name} balcony safety nets should close lower gaps and corners while keeping the balcony usable.`,
    quoteHint: `Send one full balcony photo, two corner photos, and a short note about children or pets. ${quoteDetail(area)}`,
    faqs: [
      {
        q: `Do you provide balcony safety net installation near me in ${area.name}?`,
        a: `Yes. We handle balcony safety net fitting in ${area.name}, Mangalore after checking the railing, side walls, and fixing surface.`,
      },
      {
        q: "Will the net block air or light?",
        a: "No, the right net line keeps air and daylight moving while closing the risky opening.",
      },
    ],
  }),
  "pigeon-safety-nets": (area) => ({
    title: `Pigeon safety net installation in ${area.name}, Mangalore`,
    description: `Pigeon safety nets in ${area.name}, Mangalore for balconies, ducts, ledges, utility corners, and bird entry gaps.`,
    intro: [
      `Pigeon net installation near me searches in ${area.name} usually start after birds begin using a balcony corner, pipe gap, duct opening, or shaded ledge repeatedly.`,
      `For ${area.building}, the net has to close the actual entry route instead of covering only the dirty patch.`,
      `We check ${area.access} and plan the border so the pigeon safety net stays firm around corners, pipes, and cleaning access points.`,
    ],
    areaNotes: [
      `Good for pigeon safety net installation in ${areaLine(area)} where birds enter balconies or service openings.`,
      `Pipe-side gaps and shaded corners need tighter cut-and-tie work than a plain front opening.`,
      "For narrow sitting ledges, bird spikes may be better than a full net.",
    ],
    imageCaption: `${area.name} pigeon nets should close entry points neatly before birds settle inside.`,
    quoteHint: `Send a wide balcony or duct photo, close photos of pipe gaps, and where droppings collect. ${quoteDetail(area)}`,
    faqs: [
      {
        q: `Can pigeon nets be fitted near me in ${area.name}?`,
        a: `Yes. We fit pigeon safety nets in ${area.name} for balconies, utility areas, duct openings, and common bird entry points.`,
      },
      {
        q: "Can the net be fitted around pipes?",
        a: "Yes, pipe gaps are handled with careful cut-and-tie work so birds do not enter through loose pockets.",
      },
    ],
  }),
  "invisible-grills": (area) => ({
    title: `Invisible grill installation in ${area.name}, Mangalore`,
    description: `Invisible grills in ${area.name}, Mangalore for balcony openings, windows, upper-floor flats, and open-view safety needs.`,
    intro: [
      `Invisible grill installation near me in ${area.name} is usually chosen when the opening needs a firmer safety barrier but the view should stay open.`,
      `${area.name} homes and apartments may need invisible grills for windows, balcony fronts, and upper-floor openings where netting feels too soft.`,
      `Before installation, we check ${area.surface} because channel fixing and wire tension depend on the frame and wall condition.`,
    ],
    areaNotes: [
      `Useful for invisible grill installation in ${areaLine(area)} where balcony or window safety should look clean and modern.`,
      `The opening must have a stable channel path around ${area.access}.`,
      "Coastal exposure and daily use are considered before deciding the fitting approach.",
    ],
    imageCaption: `${area.name} invisible grills should protect the opening while keeping the view visually light.`,
    quoteHint: `Send a full opening photo, side frame photos, approximate width and height, and floor level. ${quoteDetail(area)}`,
    faqs: [
      {
        q: `Do you install invisible grills near me in ${area.name}?`,
        a: `Yes. We provide invisible grill installation in ${area.name}, Mangalore for balconies, windows, and upper-floor openings after a fixing check.`,
      },
      {
        q: "Is an invisible grill stronger than a net?",
        a: "It is a firmer barrier than netting, but it needs proper channels, wire tension, and stable fixing points.",
      },
    ],
  }),
  "sports-nets": (area) => ({
    title: `Sports net installation in ${area.name}, Mangalore`,
    description: `Sports nets in ${area.name}, Mangalore for terrace cricket, ball-stop sides, practice corners, and home play areas.`,
    intro: [
      `Sports net installation near me in ${area.name} is useful when terrace cricket, children's play, or practice sessions send balls toward windows, roads, neighboring homes, or open edges.`,
      `For ${area.building}, the best sports net layout follows the ball path instead of enclosing every side without reason.`,
      `We check ${area.access}, support points, and expected ball impact before suggesting height, border rope, and fixing style.`,
    ],
    areaNotes: [
      `Good for ball-stop net installation in ${areaLine(area)} on terraces, play corners, and open-side practice areas.`,
      `Support spacing matters more on wider or wind-exposed openings.`,
      "The net should control ball travel while keeping terrace movement practical.",
    ],
    imageCaption: `${area.name} sports nets should protect the ball escape side without taking over the full terrace.`,
    quoteHint: `Send a terrace photo from the playing side, the risky side, and the approximate net length and height needed. ${quoteDetail(area)}`,
    faqs: [
      {
        q: `Can sports nets be installed near me in ${area.name}?`,
        a: `Yes. We install sports nets in ${area.name}, Mangalore for terrace cricket, home play areas, and ball-control edges.`,
      },
      {
        q: "Can it handle cricket practice?",
        a: "Yes, but the net grade and fixing plan should match how hard and how often the ball is hit.",
      },
    ],
  }),
  "bird-spikes-installation": (area) => ({
    title: `Bird spike installation in ${area.name}, Mangalore`,
    description: `Bird spikes in ${area.name}, Mangalore for ledges, parapets, AC outdoor-unit tops, signs, and narrow bird sitting points.`,
    intro: [
      `Bird spike installation near me in ${area.name} is best when birds sit on narrow ledges, AC tops, sign edges, or parapets but are not entering a wide balcony opening.`,
      `${area.name} buildings can have visible ledges and shaded sitting lines, so the spike row should look neat instead of patched in short pieces.`,
      `We check ${area.surface}, ledge width, and access before deciding whether spikes or pigeon netting will solve the issue better.`,
    ],
    areaNotes: [
      `Useful for bird spike installation in ${areaLine(area)} on ledges, sunshades, signs, and parapets birds keep using.`,
      `A continuous spike line works better than covering only the dirtiest patch.`,
      "Open balcony entry problems should be handled with netting, not spikes alone.",
    ],
    imageCaption: `${area.name} bird spikes should follow the full sitting line and stay low-profile from view.`,
    quoteHint: `Send a close ledge photo, a wider view, and the full length birds are using. ${quoteDetail(area)}`,
    faqs: [
      {
        q: `Do you provide bird spike installation near me in ${area.name}?`,
        a: `Yes. We fit bird spikes in ${area.name}, Mangalore for narrow ledges, parapets, AC tops, and sign-side sitting points.`,
      },
      {
        q: "Are spikes better than pigeon nets?",
        a: "Spikes are better for narrow sitting points. Pigeon nets are better when birds enter a balcony, duct, or larger opening.",
      },
    ],
  }),
};

export const mangaloreManualAreaPages: AreaPageContent[] = Object.entries(
  servicePages
).flatMap(([serviceSlug, buildPage]) =>
  mangaloreAreas.map((area) => ({
    serviceSlug,
    locationSlug: area.slug,
    ...buildPage(area),
  }))
);
