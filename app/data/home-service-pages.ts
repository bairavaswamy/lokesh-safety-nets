export type HomeServicePageContent = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  image: string;
  heroAlt: string;
  imageCaption: string;
  intro: string[];
  bestFor: string[];
  process: {
    title: string;
    text: string;
  }[];
  materials: {
    name: string;
    detail: string;
  }[];
  comparison: {
    option: string;
    worksFor: string;
    note: string;
  }[];
  notes: string[];
  faqs: {
    q: string;
    a: string;
  }[];
  relatedSlugs: string[];
};

export const homeServicePages: HomeServicePageContent[] = [
  {
    slug: "duct-area-nets",
    title: "Duct area nets for cleaner service openings",
    shortTitle: "Duct Area Nets",
    summary:
      "Netting for open shafts, service pockets, pipe gaps, and hard-to-clean duct openings.",
    description:
      "Duct area nets close open service pockets while keeping air movement and maintenance access in mind.",
    image: "/generated/home-duct-area-nets-v2.webp",
    heroAlt: "Duct area net fitted around a service opening",
    imageCaption:
      "Duct netting should close the entry route without making pipe access difficult later.",
    intro: [
      "Duct openings collect more trouble than people expect. Birds, dry leaves, dust, and loose debris can enter through small gaps around pipes or shaft edges.",
      "A good duct net is planned around the route of entry, not only the visible dirty patch. Pipes, brackets, exhaust lines, and cleaning reach all matter.",
      "The finish should be tight around the border, neat near pipe cuts, and practical enough for future maintenance.",
    ],
    bestFor: [
      "Open service shafts with bird or debris entry",
      "Pipe gaps that need clean cut-and-tie work",
      "Utility pockets that should remain ventilated",
      "Hard-to-clean corners behind balcony or kitchen lines",
    ],
    process: [
      {
        title: "Find the entry route",
        text: "We check the shaft mouth, pipe runs, corners, and ledges before deciding where the net should sit.",
      },
      {
        title: "Plan pipe cuts",
        text: "Openings around pipes are marked first so the net does not hang loose after fitting.",
      },
      {
        title: "Fix the border",
        text: "The net is tied across the usable edge with clean tension and no soft corner pockets.",
      },
      {
        title: "Check access",
        text: "Before finishing, we check whether cleaning or basic service work can still be handled.",
      },
    ],
    materials: [
      {
        name: "HDPE net",
        detail:
          "Useful for service openings that need a stronger and more visible barrier.",
      },
      {
        name: "Transparent net",
        detail:
          "Used when the opening should stay lighter from view while still closing entry gaps.",
      },
      {
        name: "Border rope",
        detail:
          "Keeps the edge stable around corners, pipe lines, and awkward shaft shapes.",
      },
      {
        name: "Hooks and fasteners",
        detail:
          "Chosen after checking wall strength, tile edges, pipe spacing, and fixing reach.",
      },
    ],
    comparison: [
      {
        option: "Duct area net",
        worksFor: "Open shafts, pipe gaps, and service pockets",
        note: "Best when the entry point is wider than a narrow ledge.",
      },
      {
        option: "Bird spikes",
        worksFor: "Thin ledges where birds only sit",
        note: "Not useful when birds are entering the duct opening.",
      },
      {
        option: "Solid covering",
        worksFor: "Non-ventilated closures",
        note: "Can block airflow or future access if used in the wrong place.",
      },
    ],
    notes: [
      "Pipe gaps need careful tying, not a stretched net over the top.",
      "The opening should be checked before closing so nothing is trapped inside.",
      "Access for cleaning or repair should be discussed before fitting.",
      "Loose corners are the most common reason duct netting fails early.",
    ],
    faqs: [
      {
        q: "Can duct area nets be fitted around pipes?",
        a: "Yes. Pipe gaps are handled with cut-and-tie work so the edge does not stay loose.",
      },
      {
        q: "Will the duct still get airflow?",
        a: "Netting keeps airflow open in most layouts while stopping bird or debris entry.",
      },
      {
        q: "Can the duct be cleaned later?",
        a: "That depends on the opening. Cleaning access is checked before deciding the final border line.",
      },
      {
        q: "Is this better than bird spikes?",
        a: "Use netting when birds or debris enter an open space. Use spikes when birds only sit on a narrow ledge.",
      },
      {
        q: "What photos help for this page?",
        a: "Send one wide duct photo and close photos of pipe gaps, side corners, and the fixing surface.",
      },
    ],
    relatedSlugs: ["pigeon-safety-nets", "transparent-nets", "bird-spikes-installation"],
  },
  {
    slug: "window-safety-nets",
    title: "Window safety nets for everyday protection",
    shortTitle: "Window Safety Nets",
    summary:
      "Lightweight netting for open windows, child-use rooms, pets, and ventilation-friendly coverage.",
    description:
      "Window safety nets add a light barrier for open windows while keeping air and daylight moving through the room.",
    image: "/generated/home-window-safety-nets-v2.webp",
    heroAlt: "Window safety net fitted across a bright window opening",
    imageCaption:
      "A window safety net should sit cleanly around the frame without disturbing normal window use.",
    intro: [
      "Window safety netting works best when it is planned around the frame, shutter movement, and the way the room is used.",
      "The goal is not to make a window feel blocked. It is to close the risky opening while keeping air, light, and daily cleaning practical.",
      "Each fitting needs a clear border line, stable corners, and enough care around grills, sliding tracks, and handle access.",
    ],
    bestFor: [
      "Windows used by children or pets",
      "Openings where air and daylight should stay clear",
      "Frames that cannot take a heavier grill",
      "Rooms where a removable or lighter barrier is preferred",
    ],
    process: [
      {
        title: "Check the frame",
        text: "We look at shutter movement, grill spacing, track clearance, and where the border can sit.",
      },
      {
        title: "Pick the net line",
        text: "The net is planned so it does not block handles, sliding panels, or cleaning reach.",
      },
      {
        title: "Fix and tension",
        text: "Corners are tied neatly and the net is adjusted so the window does not feel heavy.",
      },
      {
        title: "Review use",
        text: "The final check makes sure the window can still be used in the expected way.",
      },
    ],
    materials: [
      {
        name: "Transparent nylon net",
        detail:
          "A lighter-looking option for windows where daylight and view matter.",
      },
      {
        name: "HDPE safety net",
        detail:
          "Useful when the window needs a stronger and more visible safety layer.",
      },
      {
        name: "Slim border rope",
        detail:
          "Keeps the net edge tidy around frames, grills, and wall corners.",
      },
      {
        name: "Frame-safe fasteners",
        detail:
          "Chosen after checking whether the fixing sits on wall, frame, or grill support.",
      },
    ],
    comparison: [
      {
        option: "Window safety net",
        worksFor: "Light barrier with airflow",
        note: "Good when the opening needs coverage without a heavy look.",
      },
      {
        option: "Invisible grill",
        worksFor: "Permanent wire barrier",
        note: "Better when a firmer system and clean channel line are possible.",
      },
      {
        option: "Metal grill",
        worksFor: "Heavy fixed protection",
        note: "Strong, but changes the window appearance more noticeably.",
      },
    ],
    notes: [
      "Window handle and shutter movement should be checked before fixing.",
      "Netting is lighter than a grill, but it still needs a steady border.",
      "Pet-use windows need tighter corner planning.",
      "A clear frame photo helps avoid guesswork before measurement.",
    ],
    faqs: [
      {
        q: "Can window safety nets be fitted without blocking air?",
        a: "Yes. Netting is commonly chosen because it keeps air and light open.",
      },
      {
        q: "Will the window still open?",
        a: "That depends on the window type. Shutter movement is checked before fixing the net line.",
      },
      {
        q: "Is this suitable for pets?",
        a: "Yes, when the corners and lower edge are planned for the pet's size and behavior.",
      },
      {
        q: "Is a window net stronger than an invisible grill?",
        a: "No. Invisible grills are firmer. Window nets are lighter and simpler for many openings.",
      },
      {
        q: "What should I send before measurement?",
        a: "Send a full window photo, a close frame photo, and a photo showing shutter or grill clearance.",
      },
    ],
    relatedSlugs: ["invisible-grills", "pet-safety-nets", "transparent-nets"],
  },
  {
    slug: "terrace-safety-nets",
    title: "Terrace safety nets for open roof edges",
    shortTitle: "Terrace Safety Nets",
    summary:
      "Netting for exposed terrace sides, roof edges, upper-floor openings, and safety-focused coverage.",
    description:
      "Terrace safety nets help reduce risk around exposed roof edges while keeping the open space usable.",
    image: "/generated/home-terrace-safety-nets-v2.webp",
    heroAlt: "Terrace safety net fitted along an exposed roof edge",
    imageCaption:
      "Terrace netting should protect the risky edge without turning the roof into an awkward enclosure.",
    intro: [
      "Terrace safety work needs a careful look at edge height, wind exposure, support points, and how the roof is used.",
      "A strong-looking net alone is not enough. The fixing line and support method decide whether the installation stays steady.",
      "The best layout protects the open side while keeping movement, cleaning, and roof access practical.",
    ],
    bestFor: [
      "Open roof edges with regular movement close to the edge",
      "Upper-floor spaces used by children or pets",
      "Terraces with one or two exposed sides",
      "Roof corners where a lighter barrier is preferred",
    ],
    process: [
      {
        title: "Study the edge",
        text: "We check parapet height, open sides, floor level, and how close people move to the edge.",
      },
      {
        title: "Find supports",
        text: "Possible fixing points, poles, and walls are reviewed before net height is chosen.",
      },
      {
        title: "Fit the border",
        text: "The net is tied with tension that suits the opening and exposure.",
      },
      {
        title: "Check movement",
        text: "The layout is reviewed so normal terrace use is not made difficult.",
      },
    ],
    materials: [
      {
        name: "HDPE safety net",
        detail:
          "A strong outdoor choice for exposed openings and wider roof edges.",
      },
      {
        name: "Support rope",
        detail:
          "Used to keep long net runs from sagging between fixing points.",
      },
      {
        name: "Hooks and clamps",
        detail:
          "Selected after checking walls, parapets, and support surfaces.",
      },
      {
        name: "Optional frame support",
        detail:
          "Useful when there are not enough safe fixing points for the needed height.",
      },
    ],
    comparison: [
      {
        option: "Terrace safety net",
        worksFor: "Open roof edges and exposed sides",
        note: "Lightweight compared with metal barriers, but needs good support.",
      },
      {
        option: "Sports net",
        worksFor: "Ball impact and play zones",
        note: "Different support planning because repeated impact matters.",
      },
      {
        option: "Permanent railing",
        worksFor: "Heavy fixed edge protection",
        note: "More structural, slower, and usually more visible.",
      },
    ],
    notes: [
      "Wind exposure changes the support plan.",
      "Long open sides may need poles or added support.",
      "A terrace safety net is not the same as a ball-stop net.",
      "Access and maintenance should be discussed before fixing.",
    ],
    faqs: [
      {
        q: "Can terrace safety nets be fitted on open roof edges?",
        a: "Yes, if there are safe fixing points or space for support poles.",
      },
      {
        q: "How tall should the terrace net be?",
        a: "Height depends on the edge, use of the terrace, exposure, and available supports.",
      },
      {
        q: "Is terrace safety netting the same as sports netting?",
        a: "No. Sports netting is planned for ball impact, while terrace safety netting is planned around edge coverage.",
      },
      {
        q: "Can it be fitted on only one side?",
        a: "Yes. If one side is the main risk, focused coverage can be cleaner and easier to maintain.",
      },
      {
        q: "What photos are useful?",
        a: "Send wide roof photos, close views of the edge, and photos of possible walls, poles, or fixing points.",
      },
    ],
    relatedSlugs: ["sports-nets", "ball-stop-nets", "pet-safety-nets"],
  },
  {
    slug: "transparent-nets",
    title: "Transparent nets for lighter-looking protection",
    shortTitle: "Transparent Nets",
    summary:
      "Clearer netting for balconies, windows, and openings where the view should stay soft.",
    description:
      "Transparent nets provide a lighter visual finish for openings that need coverage without a heavy look.",
    image: "/generated/home-transparent-nets-v2.webp",
    heroAlt: "Transparent net fitted across a bright balcony opening",
    imageCaption:
      "Transparent netting is chosen when the opening needs coverage but should still feel visually open.",
    intro: [
      "Transparent netting is often chosen when the space needs safety or bird-entry control, but the finish should stay visually light.",
      "It still needs the same careful planning as any other net: border line, corner tension, fixing surface, and daily use all matter.",
      "The result should be clean and practical, not a loose sheet stretched across an opening.",
    ],
    bestFor: [
      "Balconies where the view matters",
      "Windows that need lighter coverage",
      "Openings where heavy-looking netting feels too visible",
      "Spaces that need airflow and daylight",
    ],
    process: [
      {
        title: "Review the opening",
        text: "We check the shape, sides, corners, and whether the net will be touched during daily use.",
      },
      {
        title: "Choose the border",
        text: "A tidy edge matters more with transparent netting because poor tying is easier to notice.",
      },
      {
        title: "Fit with tension",
        text: "The net is fixed firmly enough to avoid sagging while keeping the finish light.",
      },
      {
        title: "Check visibility",
        text: "The final look is reviewed from inside so the space still feels open.",
      },
    ],
    materials: [
      {
        name: "Transparent nylon net",
        detail:
          "A lighter visual option for balconies, windows, and open-facing spaces.",
      },
      {
        name: "Clear border line",
        detail:
          "Used where the edge should look quieter than a dark rope line.",
      },
      {
        name: "Standard border rope",
        detail:
          "Useful where strength and edge stability matter more than minimum visibility.",
      },
      {
        name: "Wall hooks",
        detail:
          "Selected after checking whether the fixing sits on wall, frame, ceiling, or railing.",
      },
    ],
    comparison: [
      {
        option: "Transparent net",
        worksFor: "Light visual coverage",
        note: "Best when view and brightness matter.",
      },
      {
        option: "HDPE net",
        worksFor: "Stronger visible coverage",
        note: "Better when the opening needs a tougher-looking barrier.",
      },
      {
        option: "Invisible grill",
        worksFor: "Permanent wire safety",
        note: "More structured and firmer, but not the same as netting.",
      },
    ],
    notes: [
      "Transparent nets are visible up close, even if they look lighter from a distance.",
      "A neat border is important because the finish is part of the reason for choosing it.",
      "Cleaning, dust, and sun exposure should be discussed before choosing material.",
      "It works best when the opening has a clean fixing line.",
    ],
    faqs: [
      {
        q: "Are transparent nets completely invisible?",
        a: "No. They are lighter-looking than many net options, but they are still visible up close.",
      },
      {
        q: "Can transparent nets be used for balconies?",
        a: "Yes. They are often chosen for balconies where air, light, and view matter.",
      },
      {
        q: "Are they suitable for pets?",
        a: "They can be, but pet-use openings need careful corner and lower-edge planning.",
      },
      {
        q: "Are transparent nets stronger than HDPE nets?",
        a: "Material choice depends on the opening. HDPE is often selected when a stronger visible barrier is preferred.",
      },
      {
        q: "What makes transparent net fitting look clean?",
        a: "Straight borders, tight corners, and a fixing line that suits the opening shape.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "window-safety-nets", "pet-safety-nets"],
  },
  {
    slug: "ball-stop-nets",
    title: "Ball stop nets for controlled play spaces",
    shortTitle: "Ball Stop Nets",
    summary:
      "Netting for terrace cricket, practice corners, play edges, and spaces near glass or roads.",
    description:
      "Ball stop nets reduce stray-ball movement around play and practice spaces.",
    image: "/generated/home-ball-stop-nets-v2.webp",
    heroAlt: "Ball stop net fitted around a compact practice space",
    imageCaption:
      "Ball stop netting should follow the ball path instead of covering every side without reason.",
    intro: [
      "Ball stop nets are planned from the way the game is played. Direction, height, ball speed, and surrounding objects decide the layout.",
      "A simple safety net is not enough for repeated impact. The support line, net thickness, and fixing strength all matter.",
      "The best setup controls the risky side while keeping the play space comfortable and easy to maintain.",
    ],
    bestFor: [
      "Terrace cricket and practice corners",
      "Play edges near glass, parking, or walking paths",
      "Single-side ball control",
      "Compact training spaces with repeated impact",
    ],
    process: [
      {
        title: "Track the ball path",
        text: "We check where the ball travels most often and which side needs height.",
      },
      {
        title: "Check supports",
        text: "Poles, parapets, walls, and possible frames are reviewed before net size is decided.",
      },
      {
        title: "Fit for impact",
        text: "The net and border are planned for repeated hits, not only for visual coverage.",
      },
      {
        title: "Test the layout",
        text: "The final layout is checked against play direction and movement around the space.",
      },
    ],
    materials: [
      {
        name: "Sports-grade net",
        detail:
          "Chosen for repeated ball impact and a more controlled practice setup.",
      },
      {
        name: "Support rope",
        detail:
          "Keeps the net line steady across wider spans and taller openings.",
      },
      {
        name: "Pole or frame support",
        detail:
          "Used when the space does not have enough safe fixing points.",
      },
      {
        name: "Edge hardware",
        detail:
          "Selected according to surface strength, height, and expected impact.",
      },
    ],
    comparison: [
      {
        option: "Ball stop net",
        worksFor: "Sports impact and stray-ball control",
        note: "Best when direction and height matter.",
      },
      {
        option: "Terrace safety net",
        worksFor: "Edge coverage for movement near open sides",
        note: "Not planned for repeated ball impact.",
      },
      {
        option: "Full enclosure",
        worksFor: "High-frequency practice",
        note: "More coverage, but it may reduce usable space.",
      },
    ],
    notes: [
      "Ball direction matters more than the number of open sides.",
      "Repeated impact needs stronger planning than ordinary netting.",
      "Nearby glass and parking change the recommended height.",
      "A focused barrier can be better than enclosing everything.",
    ],
    faqs: [
      {
        q: "Can ball stop nets be used for cricket?",
        a: "Yes. Cricket needs suitable net thickness, height, and support for repeated impact.",
      },
      {
        q: "Do all sides need netting?",
        a: "Not always. If the ball mostly escapes one way, one focused side can work well.",
      },
      {
        q: "How is height decided?",
        a: "Height depends on ball direction, speed, distance from the edge, and what needs protection.",
      },
      {
        q: "Can this be semi-permanent?",
        a: "Some layouts can be planned that way, depending on supports and how often the space is used.",
      },
      {
        q: "What photos help?",
        a: "Send the play space, the likely ball direction, open sides, and possible support points.",
      },
    ],
    relatedSlugs: ["sports-nets", "terrace-safety-nets", "duct-area-nets"],
  },
  {
    slug: "pet-safety-nets",
    title: "Pet safety nets for balconies and windows",
    shortTitle: "Pet Safety Nets",
    summary:
      "Netting for pet-use balconies, window openings, railing gaps, and corners that need tighter edges.",
    description:
      "Pet safety nets help close risky openings while keeping air, light, and daily use practical.",
    image: "/generated/home-pet-safety-nets-v2.webp",
    heroAlt: "Pet safety net fitted across a balcony railing opening",
    imageCaption:
      "Pet safety netting needs extra attention at the lower edge and corners.",
    intro: [
      "Pet safety netting is different from basic balcony coverage. The weak points are usually the bottom edge, side corners, and any place a pet can push or climb.",
      "The fitting has to match the pet's size, habits, and the way the opening is used each day.",
      "A neat, tight border keeps the space useful while reducing risky gaps around railings, windows, and balcony sides.",
    ],
    bestFor: [
      "Balconies used by cats or small dogs",
      "Window openings with pet access",
      "Railing gaps and lower edge openings",
      "Corners where pets lean, climb, or push",
    ],
    process: [
      {
        title: "Understand the pet",
        text: "Size, behavior, and favorite spots are discussed before deciding the fitting line.",
      },
      {
        title: "Check lower edges",
        text: "The bottom border and side returns are reviewed because these are common weak points.",
      },
      {
        title: "Fit tighter corners",
        text: "Corners are tied with extra care so the net does not form soft pockets.",
      },
      {
        title: "Review daily use",
        text: "The layout is checked around cleaning, plants, seating, and window or balcony access.",
      },
    ],
    materials: [
      {
        name: "Transparent net",
        detail:
          "Useful when the space should stay visually light while closing pet-access gaps.",
      },
      {
        name: "HDPE net",
        detail:
          "Chosen when a more visible and stronger-looking barrier is preferred.",
      },
      {
        name: "Tight border rope",
        detail:
          "Important for the lower edge, side corners, and railing returns.",
      },
      {
        name: "Secure fasteners",
        detail:
          "Selected after checking wall, frame, ceiling, and railing strength.",
      },
    ],
    comparison: [
      {
        option: "Pet safety net",
        worksFor: "Balconies and windows used by pets",
        note: "Focuses on bottom edges and push points.",
      },
      {
        option: "Standard balcony net",
        worksFor: "General open-edge coverage",
        note: "May need extra tightening for pet use.",
      },
      {
        option: "Invisible grill",
        worksFor: "Permanent wire barrier",
        note: "Firmer, but not suitable for every frame or opening.",
      },
    ],
    notes: [
      "Pet behavior matters as much as opening size.",
      "Small gaps near the floor should not be ignored.",
      "Plants and furniture near the edge can change the risk.",
      "The net should be checked regularly if pets push or scratch it.",
    ],
    faqs: [
      {
        q: "Are pet safety nets suitable for cats?",
        a: "Yes, but cats need careful corner planning because they climb and push into edges.",
      },
      {
        q: "Can this be fitted for small dogs?",
        a: "Yes. The lower border and railing gaps should be planned around the dog's size.",
      },
      {
        q: "Will the balcony still get airflow?",
        a: "Yes. Netting keeps air and light open in most balcony and window layouts.",
      },
      {
        q: "Is transparent netting useful for pets?",
        a: "It can be, if the fitting is tight enough at the lower edge and side corners.",
      },
      {
        q: "What should I share before measurement?",
        a: "Send photos of the full opening, the bottom edge, side corners, and the pet's usual spot.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "window-safety-nets", "transparent-nets"],
  },
  {
    slug: "monkey-safety-nets",
    title: "Monkey safety nets for stronger outdoor coverage",
    shortTitle: "Monkey Safety Nets",
    summary:
      "Stronger net planning for exposed balconies, windows, and openings that need tougher coverage.",
    description:
      "Monkey safety nets use stronger outdoor planning for openings that face heavier movement and pressure.",
    image: "/generated/home-monkey-safety-nets-v2.webp",
    heroAlt: "Stronger safety net fitted across an exposed balcony opening",
    imageCaption:
      "Stronger outdoor netting needs better edge support, not only thicker material.",
    intro: [
      "Monkey safety netting needs more careful support planning than ordinary light coverage. The edge line, fixing points, and material choice all carry more importance.",
      "The opening is checked for possible pulling points, climbable edges, outer ledges, and weak corners before a layout is suggested.",
      "The work should protect the exposed opening while keeping the space usable and avoiding loose sections that can be pulled outward.",
    ],
    bestFor: [
      "Exposed balconies that need stronger net coverage",
      "Windows or open sides with climbable outside edges",
      "Openings where ordinary light netting may not be enough",
      "Corners that need firmer rope and support planning",
    ],
    process: [
      {
        title: "Check exposure",
        text: "We look at ledges, climbable edges, railings, and outside access before planning the net.",
      },
      {
        title: "Choose support points",
        text: "Fixing strength matters, so walls, ceilings, rails, and side returns are checked carefully.",
      },
      {
        title: "Fit stronger edges",
        text: "Border rope and corners are planned to reduce loose sections that can be pulled.",
      },
      {
        title: "Review weak points",
        text: "The final check focuses on corners, lower edges, and any route that could be used from outside.",
      },
    ],
    materials: [
      {
        name: "Heavy-duty HDPE net",
        detail:
          "Chosen when the opening needs a stronger and more visible outdoor barrier.",
      },
      {
        name: "Thicker border rope",
        detail:
          "Helps keep the edge stable across exposed sides and pulling points.",
      },
      {
        name: "Stronger hooks",
        detail:
          "Selected after checking surface strength and available fixing depth.",
      },
      {
        name: "Extra corner tying",
        detail:
          "Used where side returns, railing corners, or lower edges need more control.",
      },
    ],
    comparison: [
      {
        option: "Monkey safety net",
        worksFor: "Exposed openings needing stronger coverage",
        note: "Needs stronger support planning than ordinary netting.",
      },
      {
        option: "Balcony safety net",
        worksFor: "General family and pet safety",
        note: "Lighter coverage for normal open-edge use.",
      },
      {
        option: "Invisible grill",
        worksFor: "Permanent wire barrier",
        note: "May be better where channels can be fixed firmly.",
      },
    ],
    notes: [
      "Fixing strength is more important than net thickness alone.",
      "Nearby ledges and climbable surfaces should be visible in photos.",
      "Loose corners reduce the value of stronger material.",
      "The layout should avoid creating a pullable pocket.",
    ],
    faqs: [
      {
        q: "Are monkey safety nets different from balcony nets?",
        a: "Yes. They need stronger edge planning, tighter corners, and better support checks.",
      },
      {
        q: "Can this be fitted on windows?",
        a: "Yes, if the frame or surrounding wall can support the fixing method.",
      },
      {
        q: "Is thicker net enough by itself?",
        a: "No. The border, hooks, and fixing surface decide how well the net holds.",
      },
      {
        q: "Can transparent netting be used?",
        a: "Usually a stronger visible net is preferred when the opening needs tougher coverage.",
      },
      {
        q: "What photos help first?",
        a: "Send the full opening, side corners, lower edge, and any outside ledge or climbable surface.",
      },
    ],
    relatedSlugs: ["balcony-safety-nets", "terrace-safety-nets", "pet-safety-nets"],
  },
];

export function getHomeServicePageContent(slug: string) {
  return homeServicePages.find((page) => page.slug === slug);
}
