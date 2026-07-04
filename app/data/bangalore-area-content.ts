import { bangaloreLocationInput } from "./bangalore-locations";
import type { AreaPageContent } from "./service-content";

type BangaloreAreaFact = {
  building: string;
  access: string;
  surface: string;
};

type BangaloreAreaProfile = {
  name: string;
  pincode: string;
  slug: string;
} & BangaloreAreaFact;

type BangaloreAreaCopy = Omit<
  AreaPageContent,
  "serviceSlug" | "locationSlug"
>;

const bangaloreAreaFacts: Record<string, BangaloreAreaFact> = {
  adugodi: {
    building: "older homes, rentals, and apartments close to Hosur Road",
    access: "traffic-side balconies, narrow service corners, and shared walls",
    surface: "painted balcony walls, railings, and duct-side plaster",
  },
  agaram: {
    building: "compact homes, apartment balconies, and cantonment-side blocks",
    access: "balcony corners, window openings, and ledges near shaded lanes",
    surface: "older plaster, metal railings, and mixed wall edges",
  },
  "air-force-station-yelahanka": {
    building: "campus-style homes, open terraces, and wider residential blocks",
    access: "wind-exposed balconies, roof edges, and long parapet lines",
    surface: "concrete parapets, outdoor walls, and railing frames",
  },
  "arabic-college": {
    building: "busy residential streets with apartments and shop-top homes",
    access: "front balconies, utility ducts, and road-facing ledges",
    surface: "painted walls, grills, and narrow exterior ledges",
  },
  "btm-layout": {
    building: "dense apartments, PG buildings, and rental balconies",
    access: "balcony fronts, shaft openings, and pipes near utility corners",
    surface: "concrete walls, metal railings, and tiled balcony edges",
  },
  banashankari: {
    building: "family homes, apartment blocks, and terrace-side extensions",
    access: "wide balcony openings, roof edges, and plant corners",
    surface: "plaster walls, railing frames, and open parapets",
  },
  "banashankari-2nd-stage": {
    building: "older houses mixed with apartment balconies and terraces",
    access: "street-facing balconies, sunshades, and longer ledge runs",
    surface: "aged plaster, painted parapets, and metal grills",
  },
  "banashankari-3rd-stage": {
    building: "larger homes, apartment towers, and open terrace pockets",
    access: "balcony sides, roof practice corners, and utility shafts",
    surface: "concrete edges, railing posts, and wall returns",
  },
  "bangalore-city-head-office": {
    building: "market-side buildings, offices, and older upper-floor balconies",
    access: "crowded ledges, signboard edges, and compact balcony fronts",
    surface: "older masonry, metal frames, and narrow ledges",
  },
  "bangalore-general-post-office": {
    building: "central-city offices, apartments, and heritage-style edges",
    access: "visible ledges, high windows, and road-facing balconies",
    surface: "painted masonry, parapets, and grill frames",
  },
  "bangalore-university": {
    building: "campus homes, hostels, and open green-side buildings",
    access: "wide balconies, terraces, and sports practice corners",
    surface: "concrete parapets, railing posts, and outdoor walls",
  },
  bannerghatta: {
    building: "villas, apartments, and open homes near green stretches",
    access: "wide balconies, terrace edges, and bird-entry corners",
    surface: "outdoor plaster, railings, and exposed parapets",
  },
  "bannerghatta-road": {
    building: "high-rise apartments, rentals, and main-road balconies",
    access: "tall balcony fronts, duct lines, and utility corners",
    surface: "concrete walls, railing channels, and tiled edges",
  },
  bansawadi: {
    building: "apartments, independent homes, and narrow street-side ledges",
    access: "balcony pockets, AC ledges, and window-side openings",
    surface: "painted walls, grills, and small parapet edges",
  },
  basavangudi: {
    building: "older homes, family apartments, and shaded balconies",
    access: "aged ledges, balcony railings, and plant-heavy corners",
    surface: "old plaster, wood or metal frames, and painted parapets",
  },
  basaveswaranagar: {
    building: "family houses, apartment blocks, and open terrace fronts",
    access: "balcony gaps, terrace sides, and AC-unit ledges",
    surface: "painted walls, concrete parapets, and railing sections",
  },
  "benson-town": {
    building: "older apartments, quiet residential blocks, and visible ledges",
    access: "front balconies, window lines, and sunshade edges",
    surface: "aged plaster, metal railings, and narrow ledges",
  },
  "bommasandra-industrial-area": {
    building: "industrial units, worker housing, and larger open sheds",
    access: "wide openings, warehouse edges, and terrace practice spaces",
    surface: "metal frames, concrete walls, and exposed outdoor edges",
  },
  "broadway-road": {
    building: "commercial stretches, upper-floor homes, and compact balconies",
    access: "signboard ledges, road-facing balconies, and AC tops",
    surface: "metal brackets, painted masonry, and narrow exterior ledges",
  },
  byatarayanapura: {
    building: "apartments, family homes, and airport-road side buildings",
    access: "wind-facing balconies, roof edges, and utility shafts",
    surface: "concrete parapets, railing posts, and outdoor plaster",
  },
  carmelram: {
    building: "gated apartments, villas, and open green-facing balconies",
    access: "large balcony fronts, pet corners, and terrace edges",
    surface: "new plaster, railing channels, and tiled balcony sides",
  },
  "chamrajpet-west": {
    building: "older homes, shop-top floors, and compact balcony lines",
    access: "street-facing ledges, window shades, and tight service corners",
    surface: "aged masonry, painted ledges, and grill frames",
  },
  chickpet: {
    building: "market buildings, shop-top homes, and narrow upper floors",
    access: "crowded ledges, signboard edges, and small balcony openings",
    surface: "old plaster, metal brackets, and narrow fixing strips",
  },
  chikkabanavara: {
    building: "independent homes, apartment blocks, and open terraces",
    access: "roof edges, balcony gaps, and long parapet stretches",
    surface: "outdoor plaster, railings, and concrete parapets",
  },
  "cv-raman-nagar": {
    building: "apartment towers, family flats, and defence-side housing",
    access: "balcony fronts, window openings, and duct-side pipes",
    surface: "concrete walls, railing channels, and painted frames",
  },
  dasarahalli: {
    building: "industrial-side homes, apartments, and practical terraces",
    access: "utility ducts, roof edges, and wider service openings",
    surface: "concrete walls, metal frames, and exposed plaster",
  },
  "dharmaram-college": {
    building: "campus buildings, hostels, and apartment balconies",
    access: "quiet balcony fronts, shaded ledges, and open corridors",
    surface: "painted walls, railings, and older ledge lines",
  },
  doddakallasandra: {
    building: "family homes, apartment blocks, and terrace-side houses",
    access: "open balconies, stair-side terraces, and parapet edges",
    surface: "concrete parapets, railing posts, and exterior plaster",
  },
  domlur: {
    building: "apartments, office-side homes, and compact balconies",
    access: "balcony fronts, AC ledges, and utility ducts",
    surface: "painted walls, metal railings, and tiled edges",
  },
  dooravaninagar: {
    building: "old residential blocks, factory-side homes, and terraces",
    access: "utility openings, window ledges, and open roof sides",
    surface: "older plaster, concrete edges, and metal frames",
  },
  "electronic-city": {
    building: "tech-park apartments, PG buildings, and high-rise balconies",
    access: "tower balconies, utility ducts, and terrace play corners",
    surface: "new concrete walls, railing channels, and tiled balcony edges",
  },
  "fraser-town": {
    building: "older apartments, quiet homes, and visible street-facing ledges",
    access: "balconies, window shades, and narrow exterior ledges",
    surface: "aged plaster, metal grills, and painted masonry",
  },
  "bangalore-gandhinagar": {
    building: "central buildings, lodges, offices, and upper-floor homes",
    access: "signboard ledges, road-facing balconies, and compact ducts",
    surface: "old masonry, metal brackets, and narrow fixing strips",
  },
  "gavipuram-extension": {
    building: "older homes, sloped streets, and terrace-side family houses",
    access: "roof edges, balcony returns, and shaded ledge lines",
    surface: "aged plaster, concrete parapets, and metal railing posts",
  },
  gkvk: {
    building: "campus quarters, green-side homes, and open residential blocks",
    access: "tree-facing balconies, wide terraces, and long parapets",
    surface: "outdoor concrete, railing frames, and exposed plaster",
  },
  "bangalore-gokula-extension": {
    building: "apartment blocks, family homes, and railway-side residences",
    access: "balcony fronts, utility shafts, and window-side ledges",
    surface: "painted walls, grills, and concrete balcony edges",
  },
  "government-electric-factory": {
    building: "factory-side housing, older blocks, and practical terraces",
    access: "service openings, AC ledges, and open roof sides",
    surface: "concrete walls, metal frames, and painted exterior edges",
  },
  "hebbal-agricultural-farm": {
    building: "green-side homes, campus buildings, and wind-facing apartments",
    access: "wide balconies, terrace edges, and tree-facing ledges",
    surface: "outdoor plaster, parapet walls, and railing sections",
  },
  hesaraghatta: {
    building: "open homes, farm-side residences, and wider terrace spaces",
    access: "long parapets, roof edges, and open balcony fronts",
    surface: "exposed concrete, plastered walls, and metal support points",
  },
  "hesaraghatta-lake": {
    building: "lake-side homes, open terraces, and bird-facing balconies",
    access: "windy ledges, wide openings, and roof-side practice spaces",
    surface: "outdoor plaster, concrete parapets, and railing frames",
  },
  "hsr-layout": {
    building: "apartments, rental homes, and busy layout-side balconies",
    access: "utility ducts, balcony fronts, and AC-unit ledges",
    surface: "new plaster, tiled edges, and railing channels",
  },
  "hkp-road": {
    building: "older central homes, shop-top floors, and compact apartments",
    access: "street-facing ledges, small balconies, and sign edges",
    surface: "old masonry, metal brackets, and painted ledge strips",
  },
  hmt: {
    building: "older quarters, apartment blocks, and open terraces",
    access: "balcony sides, roof edges, and window ledges",
    surface: "aged plaster, concrete parapets, and metal grills",
  },
  "hospital-town-east": {
    building: "hospital-side residences, older blocks, and compact balconies",
    access: "quiet ledges, utility corners, and window shades",
    surface: "painted masonry, metal frames, and narrow ledge lines",
  },
  "hospital-town-west": {
    building: "older apartments, residential blocks, and shaded balcony pockets",
    access: "balcony returns, AC ledges, and small duct openings",
    surface: "aged plaster, railing posts, and painted exterior edges",
  },
  indiranagar: {
    building: "apartments, independent homes, and high-use balconies",
    access: "road-facing balconies, window openings, and AC ledges",
    surface: "painted walls, modern railings, and tiled balcony edges",
  },
  "bangalore-industrial-estate": {
    building: "industrial-side units, worker housing, and larger open sheds",
    access: "wide service openings, terrace edges, and metal-framed sides",
    surface: "metal posts, concrete walls, and exposed outdoor edges",
  },
  "jc-nagar": {
    building: "older homes, apartments, and compact street-side balconies",
    access: "balcony gaps, ledge lines, and shaded window openings",
    surface: "aged plaster, metal grills, and narrow concrete edges",
  },
  jalahalli: {
    building: "quarters, apartment blocks, and open north-side homes",
    access: "wide balconies, terrace edges, and utility shafts",
    surface: "concrete parapets, railing frames, and outdoor plaster",
  },
  "jayanagar-3rd-block": {
    building: "older apartments, family homes, and tree-lined balconies",
    access: "balcony fronts, window shades, and plant-heavy corners",
    surface: "painted masonry, metal railings, and aged plaster",
  },
  "jayanagar-east": {
    building: "family flats, older homes, and compact apartment openings",
    access: "balcony sides, AC ledges, and street-facing windows",
    surface: "plaster walls, grill frames, and narrow ledges",
  },
  "jayanagar-south": {
    building: "residential apartments, independent homes, and terrace spaces",
    access: "open balcony faces, roof edges, and utility corners",
    surface: "concrete parapets, painted walls, and railing posts",
  },
  "jp-nagar": {
    building: "apartment towers, villas, and active family balconies",
    access: "large balcony fronts, pet corners, and terrace play edges",
    surface: "new plaster, railing channels, and tiled balcony returns",
  },
  kadugodi: {
    building: "Whitefield-side apartments, villas, and open residential towers",
    access: "high-rise balconies, duct lines, and wind-facing ledges",
    surface: "concrete walls, metal railings, and tiled balcony edges",
  },
  kengeri: {
    building: "independent homes, apartment blocks, and wider terrace houses",
    access: "open roof sides, balcony fronts, and long parapet lines",
    surface: "outdoor plaster, concrete parapets, and metal railings",
  },
  kothanur: {
    building: "new apartments, villa homes, and green-facing balconies",
    access: "large openings, terrace edges, and bird-side ledges",
    surface: "fresh plaster, railing posts, and exterior concrete",
  },
  krishnarajapuram: {
    building: "busy apartments, railway-side homes, and practical terraces",
    access: "utility ducts, balcony fronts, and AC-unit ledges",
    surface: "painted concrete, metal frames, and tiled edges",
  },
  kumbalgodu: {
    building: "industrial-side homes, warehouses, and open terrace spaces",
    access: "wide openings, shed edges, and ball-stop boundaries",
    surface: "metal frames, concrete walls, and outdoor parapets",
  },
  koramangala: {
    building: "apartments, PG buildings, offices, and high-use balconies",
    access: "balcony fronts, utility ducts, and road-facing ledges",
    surface: "modern railings, tiled edges, and painted walls",
  },
  "koramangala-6th-block": {
    building: "dense apartments, rentals, and compact balcony openings",
    access: "utility corners, AC ledges, and narrow balcony sides",
    surface: "concrete walls, railing channels, and small ledge strips",
  },
  "kumaraswamy-layout": {
    building: "family apartments, independent homes, and south-side terrace spaces",
    access: "balcony fronts, open roof corners, and utility-side gaps",
    surface: "painted parapets, railing sections, and exterior plaster",
  },
  lingarajapuram: {
    building: "older homes, apartment balconies, and church-side residential blocks",
    access: "shaded ledges, window grills, and narrow balcony returns",
    surface: "aged plaster, metal frames, and small concrete edges",
  },
  madivala: {
    building: "dense rental blocks, market-side homes, and balcony-led apartments",
    access: "utility ducts, street-facing ledges, and tight balcony corners",
    surface: "painted concrete, metal railings, and tiled edges",
  },
  "magadi-road": {
    building: "main-road homes, mixed-use buildings, and older balcony lines",
    access: "signboard edges, upper-floor balconies, and AC-unit ledges",
    surface: "older masonry, metal brackets, and painted wall strips",
  },
  mahadevapura: {
    building: "IT-corridor apartments, villas, and high-rise utility balconies",
    access: "tower balcony faces, duct openings, and wind-facing ledges",
    surface: "new plaster, railing channels, and concrete side walls",
  },
  "mahalakshmi-layout": {
    building: "older family homes, apartment blocks, and open terrace fronts",
    access: "roof sides, balcony gaps, and shaded window openings",
    surface: "painted parapets, metal grills, and exterior concrete",
  },
  malleswaram: {
    building: "heritage homes, mature trees, and older apartment balconies",
    access: "tree-facing ledges, balcony railings, and window shade lines",
    surface: "aged plaster, wood or metal frames, and painted parapets",
  },
  "malleswaram-west": {
    building: "quiet apartments, family houses, and older terrace edges",
    access: "balcony returns, roof parapets, and plant-heavy corners",
    surface: "old plaster, concrete edges, and railing posts",
  },
  "marathahalli-colony": {
    building: "outer-ring-road apartments, PG homes, and busy balcony rows",
    access: "high balconies, utility shafts, and AC-unit pockets",
    surface: "tiled balcony edges, concrete walls, and metal railings",
  },
  maruthisevanagar: {
    building: "residential blocks, older flats, and shaded street-facing balconies",
    access: "window ledges, balcony sides, and small duct openings",
    surface: "painted masonry, grill frames, and narrow ledge strips",
  },
  mathikere: {
    building: "student rentals, family apartments, and campus-side homes",
    access: "balcony fronts, terrace play corners, and window-side ledges",
    surface: "outdoor plaster, concrete parapets, and metal grills",
  },
  nagarbhavi: {
    building: "wide layout homes, apartment blocks, and terrace-side houses",
    access: "large balcony openings, open roof sides, and long parapets",
    surface: "painted walls, railing posts, and exterior concrete",
  },
  nagasandra: {
    building: "metro-side apartments, factory-near homes, and open terraces",
    access: "wind-facing balconies, service ledges, and roof-edge corners",
    surface: "concrete parapets, metal frames, and exposed plaster",
  },
  "nandhini-layout": {
    building: "older blocks, family flats, and compact balcony fronts",
    access: "balcony gaps, window shades, and utility openings",
    surface: "aged plaster, painted ledges, and metal railings",
  },
  nayandahalli: {
    building: "main-road apartments, older houses, and bridge-side buildings",
    access: "road-facing balconies, AC ledges, and narrow exterior pockets",
    surface: "painted concrete, metal brackets, and tiled balcony returns",
  },
  "new-tippasandra": {
    building: "older apartments, rentals, and defence-side homes",
    access: "window lines, balcony corners, and shaded ledge runs",
    surface: "aged plaster, grill frames, and concrete wall edges",
  },
  padmanabhanagar: {
    building: "family homes, apartment balconies, and tree-lined terraces",
    access: "plant corners, roof parapets, and balcony side gaps",
    surface: "painted walls, concrete ledges, and metal railing posts",
  },
  "peenya-si": {
    building: "industrial-side homes, sheds, and worker housing",
    access: "wide service openings, shed edges, and terrace boundaries",
    surface: "metal supports, concrete walls, and exposed outdoor edges",
  },
  rajajinagar: {
    building: "older apartments, shop-top homes, and family terraces",
    access: "upper-floor ledges, balcony fronts, and window shade lines",
    surface: "aged masonry, painted parapets, and metal grill frames",
  },
  rajarajeshwarinagar: {
    building: "villa communities, apartments, and wider balcony spaces",
    access: "large openings, terrace sides, and pet-use balcony corners",
    surface: "fresh plaster, railing channels, and concrete parapets",
  },
  "richmond-town": {
    building: "central apartments, older homes, and office-near residences",
    access: "visible ledges, compact balconies, and AC-unit platforms",
    surface: "painted masonry, metal railings, and narrow concrete edges",
  },
  "raj-mahal-vilas-extension-2nd-stage": {
    building: "large homes, apartment blocks, and green-side terraces",
    access: "wide balcony runs, tree-facing edges, and roof parapets",
    surface: "outdoor plaster, railing posts, and concrete side walls",
  },
  "rt-nagar": {
    building: "apartment blocks, independent homes, and busy balcony fronts",
    access: "utility ducts, balcony corners, and window-side ledges",
    surface: "painted walls, metal frames, and tiled balcony edges",
  },
  "rv-niketan": {
    building: "campus-side buildings, residences, and quiet terrace edges",
    access: "roof sides, shaded corridors, and balcony openings",
    surface: "older plaster, concrete parapets, and railing sections",
  },
  sanjaynagar: {
    building: "family apartments, older homes, and north-side terraces",
    access: "balcony fronts, AC ledges, and roof-edge gaps",
    surface: "painted concrete, grill frames, and exterior plaster",
  },
  "science-institute": {
    building: "campus buildings, quarters, and green-facing balconies",
    access: "tree-side ledges, open terraces, and long parapet lines",
    surface: "concrete parapets, outdoor plaster, and metal railings",
  },
  seshadripuram: {
    building: "central apartments, shop-top floors, and compact upper ledges",
    access: "sign edges, balcony pockets, and road-facing window shades",
    surface: "old masonry, metal brackets, and painted ledge lines",
  },
  shanthinagar: {
    building: "main-road flats, older homes, and office-side balconies",
    access: "traffic-facing ledges, AC platforms, and narrow balcony returns",
    surface: "painted concrete, metal railings, and exterior wall strips",
  },
  shivajinagar: {
    building: "market-side buildings, old ledges, and upper-floor residences",
    access: "crowded ledge lines, signboard edges, and compact balconies",
    surface: "aged plaster, metal brackets, and narrow fixing points",
  },
  "sivan-chetty-gardens": {
    building: "older apartments, lake-side homes, and narrow balcony lines",
    access: "shaded ledges, balcony fronts, and window-side openings",
    surface: "painted masonry, grill frames, and small concrete edges",
  },
  srirampuram: {
    building: "older homes, shop-top floors, and compact apartment balconies",
    access: "street-facing ledges, window shades, and tight service corners",
    surface: "aged masonry, painted ledges, and metal grill frames",
  },
  "st-johns": {
    building: "hospital-side homes, apartments, and active residential balconies",
    access: "balcony openings, utility ducts, and shaded ledge lines",
    surface: "painted walls, metal railings, and concrete side edges",
  },
  "st-thomas-town": {
    building: "quiet homes, older apartments, and church-side residential blocks",
    access: "balcony returns, window-side ledges, and terrace parapets",
    surface: "aged plaster, grill frames, and painted exterior walls",
  },
  subramanyapura: {
    building: "south-side homes, apartment blocks, and wider terrace spaces",
    access: "roof edges, balcony fronts, and long parapet lines",
    surface: "outdoor plaster, concrete parapets, and railing posts",
  },
  subramanyanagar: {
    building: "older apartments, family homes, and railway-side residences",
    access: "balcony gaps, window shades, and compact duct openings",
    surface: "painted masonry, metal grills, and narrow concrete ledges",
  },
  thyagarajanagar: {
    building: "traditional homes, family apartments, and shaded terrace edges",
    access: "plant corners, balcony railings, and roof-side openings",
    surface: "aged plaster, painted parapets, and metal railing sections",
  },
  "ulsoor-ho": {
    building: "lake-side apartments, older homes, and central balcony fronts",
    access: "wind-facing ledges, balcony sides, and AC-unit platforms",
    surface: "painted concrete, metal frames, and exterior wall strips",
  },
  vasanthanagar: {
    building: "central apartments, offices, and older residential buildings",
    access: "visible upper ledges, compact balconies, and window shade lines",
    surface: "painted masonry, metal railings, and narrow concrete edges",
  },
  vidyaranyapura: {
    building: "north-side apartments, independent homes, and open terraces",
    access: "wide balcony fronts, roof corners, and tree-facing ledges",
    surface: "outdoor plaster, concrete parapets, and railing channels",
  },
  vijaynagar: {
    building: "family flats, shop-top homes, and older terrace-side buildings",
    access: "balcony returns, AC ledges, and street-facing window shades",
    surface: "aged masonry, painted walls, and metal grill frames",
  },
  vimanapura: {
    building: "defence-side homes, apartment blocks, and wind-facing balconies",
    access: "utility openings, balcony fronts, and long ledge lines",
    surface: "painted concrete, metal railings, and exterior plaster",
  },
  virgonagar: {
    building: "outer-city homes, open plots, and wider terrace houses",
    access: "large balcony openings, roof edges, and boundary-side gaps",
    surface: "exposed plaster, concrete parapets, and metal support points",
  },
  viswaneedam: {
    building: "layout homes, apartment blocks, and open family terraces",
    access: "roof parapets, balcony fronts, and shaded utility corners",
    surface: "painted walls, concrete ledges, and railing posts",
  },
  vyalikaval: {
    building: "older homes, compact apartments, and tree-lined balcony rows",
    access: "front ledges, balcony railings, and window shade edges",
    surface: "aged plaster, metal grills, and painted parapets",
  },
  viveknagar: {
    building: "dense residential streets, rentals, and compact balconies",
    access: "utility ducts, balcony corners, and road-facing ledges",
    surface: "painted concrete, metal frames, and tiled balcony edges",
  },
  whitefield: {
    building: "high-rise apartments, villas, and IT-corridor balconies",
    access: "tower balcony faces, duct shafts, and wind-facing ledges",
    surface: "new plaster, railing channels, and tiled balcony returns",
  },
  "wilson-garden": {
    building: "central homes, older apartment blocks, and compact upper floors",
    access: "street-side ledges, balcony fronts, and AC-unit pockets",
    surface: "painted masonry, metal brackets, and narrow ledge strips",
  },
  yelahanka: {
    building: "north Bangalore apartments, villas, and open terrace homes",
    access: "wide balconies, roof parapets, and tree-facing corners",
    surface: "outdoor plaster, concrete edges, and railing frames",
  },
  yeswantpur: {
    building: "metro-side homes, apartment blocks, and market-facing buildings",
    access: "upper ledges, balcony openings, and service-side gaps",
    surface: "aged masonry, painted concrete, and metal railing sections",
  },
};

const allBangaloreAreas: BangaloreAreaProfile[] = bangaloreLocationInput.map(
  (location) => ({
    ...location,
    ...bangaloreAreaFacts[location.slug],
  })
);

type BangaloreServiceKey =
  | "balcony"
  | "pigeon"
  | "grill"
  | "sports"
  | "spikes";

const hashText = (value: string) =>
  value.split("").reduce((total, letter) => total + letter.charCodeAt(0), 0);

const choose = (
  area: BangaloreAreaProfile,
  salt: string,
  options: string[]
) => options[hashText(`${area.slug}-${salt}`) % options.length];

const areaRhythm = (area: BangaloreAreaProfile, salt: string) =>
  choose(area, salt, [
    `The useful part of the visit is separating the main opening from the smaller side gaps, because ${area.access} can sit at different levels.`,
    `For ${area.pincode}, we ask for a wider photo first; it shows how ${area.surface} meets the railing, frame, or parapet.`,
    `The fitting plan changes when ${area.access} sits close to pipes, clothesline hooks, or AC brackets.`,
    `In this area, the quote is clearer when we can see both the usable space and the outside edge, not only a close-up of the problem spot.`,
    `We do not treat ${area.name} as a standard-size job; ${area.building} usually need a site-specific fixing line.`,
    `A small difference in wall edge or railing depth can change the material choice, especially around ${area.surface}.`,
  ]);

const serviceContext = (
  area: BangaloreAreaProfile,
  service: BangaloreServiceKey
) =>
  choose(area, `${service}-context`, {
    balcony: [
      `Balcony work in ${area.name} often has to leave space for clotheslines, planters, and day-to-day cleaning.`,
      `For homes around ${area.name}, we keep the lower edge tight because loose corners are what people notice first after fitting.`,
      `A neat balcony net here depends more on side-wall fixing than on simply stretching net across the front.`,
      `When the opening is used every day, we plan the knot line so hands, buckets, and drying clothes do not keep catching on it.`,
    ],
    pigeon: [
      `Pigeon work in ${area.name} is usually about finding the first sitting point before covering the full opening.`,
      `If birds are using pipe gaps or AC ledges, the net has to close those pockets instead of only covering the balcony face.`,
      `For duct-side work, we check how cleaning access can be kept before tying the final edge.`,
      `A ledge that looks small from inside may still be enough for birds, so we check the full outer line before quoting.`,
    ],
    grill: [
      `Invisible grill work in ${area.name} needs a straight channel line, so wall strength and side clearance matter from the start.`,
      `For window openings, we check whether the frame can take tension cleanly without making the wires look uneven.`,
      `Balcony grill lines are planned around view, wire spacing, and the way the family uses the opening.`,
      `Older plaster and newer tiled edges need different fixing care, so we confirm the side support before suggesting this option.`,
    ],
    sports: [
      `Sports netting in ${area.name} depends on ball direction, not just terrace size.`,
      `For terrace cricket, we check the side where shots travel most often and where nearby glass, roads, or open drops sit.`,
      `A play corner needs enough height and return on the sides, otherwise the ball slips out near the edges.`,
      `Support points are checked first because a sports net takes repeated hits, unlike light balcony netting.`,
    ],
    spikes: [
      `Bird spike work in ${area.name} starts with the sitting line; if birds are entering an open space, spikes alone are not the answer.`,
      `We check the end points carefully because birds often shift to the next short ledge if a row stops too early.`,
      `Spike rows need a clean base, so dusty or uneven ledges are reviewed before fixing starts.`,
      `For AC tops, parapets, and sign edges, the row has to follow the full usable ledge rather than only the visible stain mark.`,
    ],
  }[service]);

const areaCheckNote = (
  area: BangaloreAreaProfile,
  service: BangaloreServiceKey
) =>
  choose(area, `${service}-note`, [
    `The first check is whether ${area.access} can be reached safely without forcing the net line.`,
    `We look at ${area.surface} before deciding between hooks, clamps, ties, or a channel line.`,
    `The quote changes if the work needs outside access, longer ladders, or extra edge tying.`,
    `Photos should show the full opening and one close view of the side wall or ledge.`,
    `We check the nearby ledges too, so the problem does not simply move one step sideways.`,
    `The fixing line is planned around daily use, not only around how the page photo will look.`,
  ]);

const quoteDetail = (
  area: BangaloreAreaProfile,
  service: BangaloreServiceKey
) =>
  choose(area, `${service}-quote`, [
    `Mention if the space is a rented flat, because drilling permission can change the fitting method.`,
    `Add one photo taken from the room side and one from the balcony or terrace corner.`,
    `Tell us if children, pets, birds, or ball movement are the main reason for the work.`,
    `If there are pipes, AC brackets, grills, or planters, include them in the photo instead of cropping them out.`,
    `A short video helps when the opening has many corners or a hard-to-see outside ledge.`,
    `If timing is tight, share the pincode and floor level along with the photos.`,
  ]);

const pageBuilders: Record<
  string,
  (area: BangaloreAreaProfile) => BangaloreAreaCopy
> = {
  "balcony-safety-nets": (area) => ({
    title: `Balcony safety nets in ${area.name}`,
    description: `Balcony safety net fitting in ${area.name} ${area.pincode} for ${area.building}, planned around the actual opening.`,
    intro: [
      `${area.name} has ${area.building}, so balcony netting has to follow the actual railing and wall line.`,
      `We check ${area.access} before choosing the net, rope border, and fixing points.`,
      `${serviceContext(area, "balcony")} ${areaRhythm(area, "balcony")}`,
    ],
    areaNotes: [
      `Useful for balcony gaps in ${area.name} homes and apartments, especially where the railing line is uneven.`,
      `Fixing is planned around ${area.surface}, not guessed from a standard size.`,
      areaCheckNote(area, "balcony"),
    ],
    imageCaption: `${area.name} balcony nets should close the opening without making the balcony hard to use.`,
    quoteHint: `Send one straight balcony photo, one side-corner photo, and the pincode ${area.pincode}. ${quoteDetail(area, "balcony")}`,
    faqs: [
      {
        q: `Can balcony nets be fitted in ${area.name}?`,
        a: `Yes, after checking the railing, wall edge, reachable fixing points, and ${area.surface} in the ${area.pincode} area.`,
      },
      {
        q: "Will the balcony still get air?",
        a: `A measured net keeps airflow open while closing unsafe railing and side gaps. In ${area.name}, the final line depends on how the balcony is used every day.`,
      },
    ],
  }),
  "pigeon-safety-nets": (area) => ({
    title: `Pigeon safety nets in ${area.name}`,
    description: `Pigeon net fitting in ${area.name} ${area.pincode} for balconies, utility ducts, shaft openings, and ledges.`,
    intro: [
      `In ${area.name}, pigeon entry often starts around ${area.access}.`,
      `We close the entry path and keep the net serviceable for cleaning where the site allows it.`,
      `${serviceContext(area, "pigeon")} ${areaRhythm(area, "pigeon")}`,
    ],
    areaNotes: [
      `Good for ducts, ledges, and balcony openings in ${area.name} where birds keep returning to the same edge.`,
      `Net edges are checked around ${area.surface}.`,
      areaCheckNote(area, "pigeon"),
    ],
    imageCaption: `${area.name} pigeon nets should close the entry gap instead of only covering the visible mess.`,
    quoteHint: `Share photos of the bird entry point, the wider opening, and any pipes or ledges nearby. ${quoteDetail(area, "pigeon")}`,
    faqs: [
      {
        q: `Do pigeon nets work for ${area.name} ducts?`,
        a: `Yes, if the duct is reachable and the pipe gaps around ${area.access} can be tied neatly.`,
      },
      {
        q: "Are spikes enough instead of a net?",
        a: `Spikes suit narrow sitting ledges. Open entries in ${area.name} usually need netting so birds cannot move into the space.`,
      },
    ],
  }),
  "invisible-grills": (area) => ({
    title: `Invisible grills in ${area.name}`,
    description: `Invisible grill fitting in ${area.name} ${area.pincode} for balcony and window openings that need a cleaner view.`,
    intro: [
      `${area.name} homes may need a firmer barrier than netting, especially around ${area.access}.`,
      `We check the frame, wall strength, and line spacing before suggesting invisible grill work.`,
      `${serviceContext(area, "grill")} ${areaRhythm(area, "grill")}`,
    ],
    areaNotes: [
      `Suited for balcony and window openings in ${area.name} where a straight wire line can be supported.`,
      `Channels are planned around ${area.surface}.`,
      areaCheckNote(area, "grill"),
    ],
    imageCaption: `${area.name} invisible grills should look straight and keep the outside view open.`,
    quoteHint: `Send width, height, a full opening photo, and one close photo of the side wall or frame. ${quoteDetail(area, "grill")}`,
    faqs: [
      {
        q: `Can invisible grills be fitted in ${area.name} flats?`,
        a: `Usually yes, if the opening has suitable side support for channels and tensioned wires around ${area.surface}.`,
      },
      {
        q: "Is it stronger than a safety net?",
        a: `Invisible grills give a firmer barrier, while nets are lighter and quicker for many balcony openings. The right choice in ${area.name} depends on the frame and wall edge.`,
      },
    ],
  }),
  "sports-nets": (area) => ({
    title: `Sports nets in ${area.name}`,
    description: `Sports net fitting in ${area.name} ${area.pincode} for terrace cricket, ball-stop edges, schools, and practice corners.`,
    intro: [
      `${area.name} properties with ${area.building} often need ball-stop netting around open play edges.`,
      `We check height, boundary direction, and support points before planning the sports net layout.`,
      `${serviceContext(area, "sports")} ${areaRhythm(area, "sports")}`,
    ],
    areaNotes: [
      `Useful for terrace play and practice corners in ${area.name}, especially where one side faces a road, glass, or open drop.`,
      `Support planning depends on ${area.surface}.`,
      areaCheckNote(area, "sports"),
    ],
    imageCaption: `${area.name} sports nets should control ball movement without making the terrace awkward.`,
    quoteHint: `Send the play area length, width, open sides, and photos of support points. ${quoteDetail(area, "sports")}`,
    faqs: [
      {
        q: `Can terrace cricket nets be fitted in ${area.name}?`,
        a: `Yes, if the terrace has enough support points, safe access, and enough height above ${area.surface}.`,
      },
      {
        q: "How high should a sports net be?",
        a: `Height depends on the game, ball direction, and nearby glass, roads, or open edges around ${area.name}.`,
      },
    ],
  }),
  "bird-spikes-installation": (area) => ({
    title: `Bird spikes in ${area.name}`,
    description: `Bird spike installation in ${area.name} ${area.pincode} for ledges, AC tops, parapets, sign edges, and narrow sitting points.`,
    intro: [
      `${area.name} ledges around ${area.access} can attract birds even when the balcony itself is closed.`,
      `We check the full sitting line and the surface before placing spike rows.`,
      `${serviceContext(area, "spikes")} ${areaRhythm(area, "spikes")}`,
    ],
    areaNotes: [
      `Good for ledges, AC tops, and parapets in ${area.name} where birds sit but do not enter a wide opening.`,
      `Fixing depends on ${area.surface}.`,
      areaCheckNote(area, "spikes"),
    ],
    imageCaption: `${area.name} bird spikes should follow the ledge line neatly and avoid rough patchwork.`,
    quoteHint: `Send a close ledge photo, a wider view, and the full length birds are using. ${quoteDetail(area, "spikes")}`,
    faqs: [
      {
        q: `Can bird spikes be fitted on ${area.name} ledges?`,
        a: `Yes, if the ledge is reachable, clean enough, and wide enough for the spike base on ${area.surface}.`,
      },
      {
        q: "Do spikes stop birds entering an open balcony?",
        a: `No. Spikes stop sitting on narrow edges. Open entries in ${area.name} need netting.`,
      },
    ],
  }),
};

export const bangaloreManualAreaPages: AreaPageContent[] = Object.entries(
  pageBuilders
).flatMap(([serviceSlug, buildPage]) =>
  allBangaloreAreas.map((area) => ({
    serviceSlug,
    locationSlug: area.slug,
    ...buildPage(area),
  }))
);
