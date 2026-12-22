// Location landing pages.
//   general  -> /locations/driveways-{slug}/
//   resin    -> /locations/resin-driveways-{slug}/
// Each town carries a unique intro note + curated nearby towns (that also have
// pages) so every page has genuinely differentiated content and internal links.

const NAMES = {
  "aylsham":        "Aylsham",
  "costessey":      "Costessey",
  "cringleford":    "Cringleford",
  "cromer":         "Cromer",
  "dereham":        "Dereham",
  "drayton":        "Drayton",
  "fakenham":       "Fakenham",
  "hellesdon":      "Hellesdon",
  "holt":           "Holt",
  "kings-lynn":     "King's Lynn",
  "norfolk-broads": "the Norfolk Broads",
  "north-walsham":  "North Walsham",
  "norwich":        "Norwich",
  "sheringham":     "Sheringham",
  "sprowston":      "Sprowston",
  "taverham":       "Taverham",
  "wymondham":      "Wymondham"
};

const NOTE = {
  "aylsham":        "From the market place out to the surrounding lanes, we install and replace driveways across Aylsham to suit everything from its Georgian frontages to newer estate homes.",
  "costessey":      "Old and New Costessey have grown fast on Norwich's western edge — we surface driveways for both the established streets and the newer developments.",
  "cringleford":    "A sought-after village on the south-west edge of Norwich beside the A11 — we lay clean, high-kerb-appeal driveways for its family homes.",
  "cromer":         "On the exposed north-Norfolk coast, driveways here have to take salt air and weather — we build and finish them to stand up to it.",
  "dereham":        "Right in the middle of the county, Dereham is an easy base for our teams — we install every surface we offer across the town and its villages.",
  "drayton":        "A busy village just north-west of Norwich — we handle driveways here from tight town frontages to larger plots off the Fakenham Road.",
  "fakenham":       "A north-Norfolk market town where longer drives and rural access roads are common — we scope and surface them all, in and around Fakenham.",
  "hellesdon":      "One of Norwich's largest suburbs — we resurface and replace tired driveways right across Hellesdon's established streets.",
  "holt":           "A smart Georgian town near the coast — we match driveways to Holt's period character and its many carefully renovated properties.",
  "kings-lynn":     "A historic west-Norfolk port town — we work throughout King's Lynn and its surrounding villages on drives of every size.",
  "norfolk-broads": "Across the Broads the ground sits soft and the water table runs high — we build the sub-base up properly so driveways here drain and hold for the long term.",
  "north-walsham":  "A north-Norfolk market town — we install driveways throughout North Walsham and the villages between it and the coast.",
  "norwich":        "From the terraces of the Golden Triangle to the outer estates, we lay, resurface and replace driveways right across Norwich.",
  "sheringham":     "A north-Norfolk coastal town where driveways face sea air and slope alike — we finish them to cope with both.",
  "sprowston":      "A large suburb on Norwich's north-east edge with plenty of newer housing — we surface driveways for older and new-build homes alike.",
  "taverham":       "A settled village north-west of Norwich — we handle driveway replacements and fresh installs across Taverham's estates.",
  "wymondham":      "A historic market town south-west of Norwich, known for its abbey — we lay driveways to suit both its period and its modern homes."
};

const NEAR = {
  "aylsham":        ["north-walsham", "cromer", "norwich"],
  "costessey":      ["drayton", "taverham", "norwich"],
  "cringleford":    ["norwich", "wymondham"],
  "cromer":         ["sheringham", "holt", "north-walsham"],
  "dereham":        ["norwich", "fakenham"],
  "drayton":        ["taverham", "costessey", "hellesdon"],
  "fakenham":       ["holt", "dereham", "kings-lynn"],
  "hellesdon":      ["norwich", "drayton", "sprowston"],
  "holt":           ["sheringham", "cromer", "fakenham"],
  "kings-lynn":     ["fakenham", "dereham"],
  "norfolk-broads": ["norwich", "sprowston"],
  "north-walsham":  ["cromer", "aylsham", "sheringham"],
  "norwich":        ["sprowston", "hellesdon", "costessey"],
  "sheringham":     ["cromer", "holt", "north-walsham"],
  "sprowston":      ["norwich", "hellesdon", "north-walsham"],
  "taverham":       ["drayton", "costessey", "norwich"],
  "wymondham":      ["norwich", "cringleford"]
};

// Villages and districts around each town, listed in the "Areas around ..." block.
const VILLAGES = {
  "aylsham":        ["Blickling", "Burgh-next-Aylsham", "Banningham", "Brampton", "Cawston", "Corpusty", "Erpingham", "Hevingham", "Ingworth", "Itteringham", "Marsham", "Oulton", "Saxthorpe", "Tuttington"],
  "costessey":      ["Old Costessey", "New Costessey", "Queen's Hills", "Bawburgh", "Easton", "Ringland", "Bowthorpe", "Honingham", "Taverham", "Drayton"],
  "cringleford":    ["Eaton", "Colney", "Keswick", "Hethersett", "Ketteringham", "Intwood", "Swardeston", "Mulbarton", "East Carleton"],
  "cromer":         ["Overstrand", "East Runton", "West Runton", "Northrepps", "Southrepps", "Felbrigg", "Roughton", "Aylmerton", "Sidestrand", "Trimingham"],
  "dereham":        ["Toftwood", "Scarning", "Swanton Morley", "Gressenhall", "Shipdham", "Yaxham", "Mattishall", "Hoe", "Beetley", "North Elmham"],
  "drayton":        ["Thorpe Marriott", "Taverham", "Horsford", "Hellesdon", "Felthorpe", "Attlebridge", "Costessey", "Horsham St Faith"],
  "fakenham":       ["Hempton", "Pudding Norton", "Sculthorpe", "Great Ryburgh", "Kettlestone", "Little Snoring", "Great Snoring", "East Barsham", "Tattersett", "Thursford"],
  "hellesdon":      ["Drayton", "Horsford", "Old Catton", "Sprowston", "Costessey", "Taverham", "Horsham St Faith", "Spixworth"],
  "holt":           ["Letheringsett", "High Kelling", "Hempstead", "Edgefield", "Hunworth", "Baconsthorpe", "Cley-next-the-Sea", "Glandford", "Weybourne", "Kelling"],
  "kings-lynn":     ["Gaywood", "South Wootton", "North Wootton", "Castle Rising", "West Lynn", "Clenchwarton", "Terrington St Clement", "Middleton", "Gayton", "Grimston", "West Winch"],
  "norfolk-broads": ["Wroxham", "Hoveton", "Horning", "Potter Heigham", "Ludham", "Stalham", "Hickling", "Acle", "Brundall", "Reedham"],
  "north-walsham":  ["Worstead", "Bacton", "Mundesley", "Knapton", "Swafield", "Felmingham", "Antingham", "Westwick", "Edingthorpe", "Witton"],
  "norwich":        ["Thorpe St Andrew", "Eaton", "Earlham", "Old Catton", "Lakenham", "Trowse", "Bowthorpe", "Poringland", "Hellesdon", "Sprowston"],
  "sheringham":     ["Upper Sheringham", "Beeston Regis", "West Runton", "Weybourne", "Bodham", "Aylmerton", "Gresham", "Kelling"],
  "sprowston":      ["Old Catton", "Rackheath", "Thorpe St Andrew", "Salhouse", "Horsham St Faith", "Spixworth", "Great Plumstead", "Blofield"],
  "taverham":       ["Thorpe Marriott", "Drayton", "Ringland", "Costessey", "Felthorpe", "Attlebridge", "Weston Longville", "Morton on the Hill"],
  "wymondham":      ["Hethersett", "Morley", "Crownthorpe", "Wicklewood", "Spooner Row", "Ashwellthorpe", "Bunwell", "Barford", "Silfield", "Wramplingham"]
};

// Photos taken in the town itself, for towns whose project isn't in services.js
// (so locationWork.js can't match it). Used as the hero when there is no matched work.
const PHOTO = {
  "holt":       { src: "/assets/images/resin/projects/holt-golden-harvest/holt-golden-harvest-resin-driveway-finished.webp", alt: "Golden Harvest resin driveway, Holt" },
  "kings-lynn": { src: "/assets/images/resin/projects/kings-lynn-grey-marble/kings-lynn-grey-marble-resin-driveway-finished.webp", alt: "Grey Marble resin driveway, King's Lynn" },
  "fakenham":   { src: "/assets/images/resin/projects/fakenham-charcoal/fakenham-charcoal-resin-driveway-finished.webp", alt: "Charcoal resin driveway, Fakenham" }
};

function list(a) { return a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a.join(""); }

// Local FAQs. Only facts that hold for every job: no deposit, same-day reply,
// in-house team, the national permitted-development rule for front driveways.
function faqs(slug, name, resin) {
  const v = VILLAGES[slug] || [];
  const out = [
    { q: `Do you cover the villages around ${name}?`,
      a: `Yes. We're based in Taverham and work across ${name} and the villages around it${v.length ? ", including " + list(v.slice(0, 4)) : ""}. If you're not sure we cover you, send us your postcode and we'll confirm.` },
    resin
      ? { q: `Is resin bound a good choice for a driveway in ${name}?`,
          a: "For most homes, yes. Resin bound is permeable, so rain drains straight through. It's seamless, with no joints for weeds, and comes in over fifty colours. It needs a solid base underneath, which our own team digs out and builds before the resin goes down." }
      : { q: `Which driveway surface suits a home in ${name}?`,
          a: "It depends on the look you want, your budget, how the ground drains and how much traffic the drive takes. Resin bound is seamless and permeable, tar and chip suits rural and period properties, tarmac is quick and cost-effective, block paving is classic and easy to repair, and gravel is the lowest-cost option. We'll talk you through them at the free site visit." },
    { q: `Do I need planning permission for a ${resin ? "resin " : ""}driveway in ${name}?`,
      a: resin
        ? "Usually not. Resin bound is permeable, so it normally falls within permitted development. If your home is listed, other rules can apply, and we'll point that out at the site visit."
        : "Usually not, if the surface is permeable or drains into a lawn or border on your own property. A non-permeable surface over 5 square metres of front garden that drains onto the road needs permission. We'll tell you which applies to your drive." },
    { q: "How quickly will you get back to me?",
      a: "The same day. We'll arrange a free site visit to measure up and check what's under your current drive, and we'll often price it on the day." },
    { q: "Do you need a deposit?",
      a: "No. We don't ask for a deposit on any job. Payment terms are set out on your proposal." }
  ];
  return out;
}

function build(slug, i, resin) {
  return {
    slug,
    name: NAMES[slug],
    note: NOTE[slug],
    i,
    nearby: (NEAR[slug] || []).map((s) => {
      const r = resin && RESIN.includes(s);
      return { slug: s, name: NAMES[s],
        href: r ? `/locations/resin-driveways-${s}/` : `/locations/driveways-${s}/`,
        label: (r ? "Resin driveways in " : "Driveways in ") + NAMES[s] };
    }),
    villages: VILLAGES[slug] || [],
    photo: PHOTO[slug] || null,
    faqs: faqs(slug, NAMES[slug], resin)
  };
}

const GENERAL = [
  "aylsham", "costessey", "cringleford", "cromer", "dereham", "drayton",
  "fakenham", "hellesdon", "holt", "kings-lynn", "norfolk-broads",
  "north-walsham", "norwich", "sheringham", "sprowston", "taverham", "wymondham"
];

const RESIN = [
  "aylsham", "holt", "kings-lynn", "norfolk-broads",
  "norwich", "sheringham", "wymondham"
];

module.exports = {
  driveways: GENERAL.map((s, i) => build(s, i, false)),
  resinDriveways: RESIN.map((s, i) => build(s, i, true))
};
