import mistyMountainImg from '../../assets/project images/Misty Hilltop Terraced Community.webp';
import iiaGuestHouseImg from '../../assets/project images/Modern Brick-and-Stone House Exterior.webp';
import motherTeresaUnivImg from '../../assets/project images/Modern Administrative Block Facade.webp';
import ramamurthyResidenceImg from '../../assets/project images/Stone House Entrance Among Forested Hills.webp';
import sunnySamuelResidenceImg from '../../assets/project images/Misty Hillside Stone Estate.webp';
import rathakrishnanResidenceImg from '../../assets/project images/Modern House with Golden Slatted Fence.webp';
import dheenathayalaResidenceImg from '../../assets/project images/Modern Curved Villa in a Lush Garden.webp';
import sebastianResidenceImg from '../../assets/project images/Rustic Stone Cottage in the Forest.webp';
import ramanujamResidenceImg from '../../assets/project images/Stone Garden Gate and Welcoming Entryway.webp';
import rameshResidenceImg from '../../assets/project images/Stone-Clad Hillside House.webp';
import malathiResidenceImg from '../../assets/project images/Rustic Brick House Among Lush Greenery.webp';
import sarangiResidenceImg from '../../assets/project images/Tranquil Mountain Cottage Retreat.webp';
import balachandranResidenceImg from '../../assets/project images/Misty Hillside House with Terracotta Facade.webp';
import coakersViewDeckImg from '../../assets/project images/Coaker’s Walk Misty Entrance.webp';
import coakersArchwayImg from '../../assets/project images/Coaker’s Walk Entrance Welcome.webp';
import moonjikalGalleryImg from '../../assets/project images/Hillside Grandstand Community Sports Day.webp';
import silverCascadeArchImg from '../../assets/project images/Kodaikanal Entrance Gate in Tamil.webp';
import thandigudiBridgeImg from '../../assets/project images/White Pedestrian Bridge Over Rocky Stream.webp';
import bitumenRoadworkImg from '../../assets/project images/Forest Road Junction Construction.webp';

const galleryModules = import.meta.glob('../../assets/project images/*/[0-9][0-9].{jpg,webp}', {
  eager: true,
  import: 'default',
});

function buildProjectGallery(folderSlug, primaryImages) {
  const prefix = `../../assets/project images/${folderSlug}/`;
  const extraPhotos = Object.entries(galleryModules)
    .filter(([pathKey]) => pathKey.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, assetUrl]) => assetUrl);
  return [...primaryImages, ...extraPhotos];
}

export const projectCategories = [
  'All Projects',
  'Residential',
  'Institutional',
  'Civic Landmarks',
  'Infrastructure',
];

export const projectsList = [
  {
    id: 'misty-mountain-kodaikanal',
    category: 'Residential',
    status: 'Completed • 2005–2012',
    title: 'Misty Mountain Kodaikanal',
    location: 'Misty Mountain, Naidupuram, Kodaikanal',
    area: '92,850 Sq.Ft.',
    topology: 'Shriram Group • 85 Units / 36 Bldgs',
    duration: '2005 – 2012 • ₹12 Crores',
    image: mistyMountainImg,
    images: buildProjectGallery('misty-mountain-kodaikanal', [mistyMountainImg]),
    alt: 'Misty Mountain terraced residential township in Naidupuram, Kodaikanal',
    summary:
      'Large-scale terraced hillside residential community featuring multi-storey apartments, cottages, individual villas, and a central restaurant arranged across staggered valley contours.',
    challenge:
      'Sequencing 36 separate building footprints along steep hill gradients while routing internal road access and mountain monsoon drainage safely between terraces.',
    solution:
      'Constructed contour-matched granite retaining walls, elevated external stairways, and pitched Mangalore-tiled roofs designed for mist and heavy rainfall.',
    highlights: [
      '44 × 2 BHK Apartments & 12 × 1 BHK Apartments',
      '14 × 2 BHK Cottages & 14 × Individual Villas',
      'Dedicated Central Restaurant Facility',
      'Interconnected paved hillside driveways & stone embankment stairs',
    ],
    serviceType: 'Real Estate & Development',
  },
  {
    id: 'indian-institute-of-astrophysics',
    category: 'Institutional',
    status: 'Completed • 2011–2012',
    title: 'Indian Institute of Astrophysics Guest House',
    location: 'Observatory, Kodaikanal',
    area: '8,600 Sq.Ft.',
    topology: 'IIA Bangalore • Guest House',
    duration: '2011 – 2012 • ₹1.5 Crore',
    image: iiaGuestHouseImg,
    images: buildProjectGallery('indian-institute-of-astrophysics', [iiaGuestHouseImg]),
    alt: 'Indian Institute of Astrophysics brick-and-stone guest house at Observatory, Kodaikanal',
    summary:
      'Dedicated residential guest house for visiting scientists and researchers, pairing natural highland granite masonry with warm exposed brickwork.',
    challenge:
      'Maintaining bright, damp-free interior living quarters and long walkways amid dense tree cover and cool upper-ridge cloud cover.',
    solution:
      'Combined dressed stone columns and teakwood joinery with recessed ceiling skylights, parquet timber flooring, and open-span steel observatory canopies.',
    highlights: [
      'Natural daylight skylight grid illuminating the central corridor',
      'Custom teakwood main doorway with glazed sidelight transom',
      'Chiseled granite reception piers & warm wooden parquet floors',
      'Adjacent arched steel-truss observatory shelter canopies',
    ],
    serviceType: 'Institutional Buildings',
  },
  {
    id: 'mother-theresa-womens-university',
    category: 'Institutional',
    status: 'Completed • 2012–2020',
    title: "Mother Theresa Women's University Campus",
    location: 'Attuvampatty, Kodaikanal',
    area: '53,100 Sq.Ft.',
    topology: 'University Campus • 4 Wings',
    duration: '2012 – 2020 • ₹10 Crores',
    image: motherTeresaUnivImg,
    images: buildProjectGallery('mother-theresa-womens-university', [motherTeresaUnivImg]),
    alt: "Administrative block at Mother Theresa Women's University, Attuvampatty, Kodaikanal",
    summary:
      'Multi-phase university campus development encompassing academic administration, science laboratories, student accommodation, and athletic facilities.',
    challenge:
      'Delivering varied structural spans—from multi-storey hostel towers to wide indoor sports courts—across undulating campus terrain.',
    solution:
      'Built pillared terracotta-roofed administrative blocks, weather-sealed hostel wings, ventilated rooftop terraces, and stainless-steel accessible ramps.',
    highlights: [
      'Administrative Block – 16,000 Sq.Ft. with pillared entrance porch',
      '5 Hostel Blocks – 21,000 Sq.Ft. multi-level student residences',
      'Science Block – 6,500 Sq.Ft. sunlit laboratory & classroom wing',
      'Indoor Sports Stadium – 9,600 Sq.Ft. sheltered athletic facility',
    ],
    serviceType: 'Institutional Buildings',
  },
  {
    id: 'ramamurthy-residence',
    category: 'Residential',
    status: 'Completed • 2010–2011',
    title: 'Mr. Ramamurthy Residence',
    location: 'Attuvampatty, Kodaikanal',
    area: '4,500 Sq.Ft.',
    topology: 'Residence • Mr. Ramamurthy',
    duration: '2010 – 2011 • ₹82 Lakhs',
    image: ramamurthyResidenceImg,
    images: buildProjectGallery('ramamurthy-residence', [ramamurthyResidenceImg]),
    alt: 'Granite-clad hillside residence with double-height glazing in Attuvampatty, Kodaikanal',
    summary:
      'Custom split-level mountain home anchored directly onto exposed hill bedrock with full hand-dressed granite facades and dramatic valley-facing glass.',
    challenge:
      'Stabilizing an excavated steep rock incline to support an elevated double-height living volume and sheltered outdoor terraces.',
    solution:
      'Constructed deep lower stone basement rooms topped by cantilevered decks, full-height gable windows, and wide external approach stairs.',
    highlights: [
      'Two-storey corner glass bay framing the mountain slope',
      'Full random-rubble granite cladding with stone chimney tower',
      'Gated driveway with stone pillar piers & wraparound railings',
      'Sheltered first-floor portico overlooking landscaped steps',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'sunny-samuel-residence',
    category: 'Residential',
    status: 'Completed • 2006–2007',
    title: 'Dr. Sunny Samuel Residence',
    location: 'Samyuktha Foundation, Kodaikanal',
    area: '4,500 Sq.Ft.',
    topology: 'Residence • Dr. Sunny Samuel',
    duration: '2006 – 2007 • ₹80 Lakhs',
    image: sunnySamuelResidenceImg,
    images: buildProjectGallery('sunny-samuel-residence', [sunnySamuelResidenceImg]),
    alt: 'Two-storey stone residence with red clay tile roof at Samyuktha Foundation, Kodaikanal',
    summary:
      'Traditional two-storey mountain residence framed by red clay-tiled hipped roofs, triangular dormer skylights, and manicured lawn terraces.',
    challenge:
      'Harmonizing generous two-level living spaces with traditional cottage proportions and tiered roadside garden boundaries.',
    solution:
      'Paired coarse stone walling and an articulated stone chimney with deep covered entry verandas and brick-panelled perimeter fencing.',
    highlights: [
      'Twin triangular dormer vents set into clay-tiled roofing',
      'Deep shaded stone-pillared entrance porch & paved forecourt',
      'Brick-inlaid compound wall with ornamental iron entry gates',
      'Upper wraparound terrace balcony & tall stone fireplace stack',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'rathakrishnan-residence',
    category: 'Residential',
    status: 'Completed • 2019–2021',
    title: "Mr. Rathakrishnan's Residence",
    location: 'Ennar Enclave, Pambarpuram, Kodaikanal',
    area: '4,500 Sq.Ft.',
    topology: 'Residence • Mr. Rathakrishnan',
    duration: '2019 – 2021 • ₹1.0 Crore',
    image: rathakrishnanResidenceImg,
    images: buildProjectGallery('rathakrishnan-residence', [rathakrishnanResidenceImg]),
    alt: 'Contemporary flat-terrace mountain home at Ennar Enclave, Pambarpuram, Kodaikanal',
    summary:
      'Contemporary minimalist mountain home featuring clean geometric planes, flat usable roof terraces, and slatted steel boundary railings.',
    challenge:
      'Supporting cantilevered upper rooms and wide open window spans on an inclined ridge plot without conventional pitched eaves.',
    solution:
      'Executed monolithic concrete framing with vertical board-formed external finishes, weatherproof flat-roof slabs, and a naturally lit central atrium.',
    highlights: [
      'Vertical ribbed slate-grey weather-shielded exterior finish',
      'Full rooftop observation deck with perimeter steel guardrails',
      'Double-height sunlit central concrete atrium & skylight roof',
      'Custom timber main entry recessed behind pergola louvers',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'dheenathayala-pandian-residence',
    category: 'Residential',
    status: 'Completed • 2006–2008',
    title: 'Mr. Dheenathayala Pandian Residence',
    location: 'Samyuktha Foundation, Kodaikanal',
    area: '5,500 Sq.Ft.',
    topology: 'Residence • Mr. Dheenathayala Pandian',
    duration: '2006 – 2008 • ₹80 Lakhs',
    image: dheenathayalaResidenceImg,
    images: buildProjectGallery('dheenathayala-pandian-residence', [dheenathayalaResidenceImg]),
    alt: 'Curved granite-column residence surrounded by gardens at Samyuktha Foundation, Kodaikanal',
    summary:
      'Spacious multi-level custom residence distinguished by a sweeping curved stone veranda opening onto mature flowering hill gardens.',
    challenge:
      'Executing a wide curved masonry colonnade and continuous balcony slab while preserving bright daylight across recessed ground-floor rooms.',
    solution:
      'Combined structural stone piers with a curved concrete sit-out, full-width sliding glass doors, and stepped plaster upper bedrooms.',
    highlights: [
      'Sweeping curved granite veranda & upper parapet deck',
      'Floor-to-ceiling sliding glass garden-view openings',
      'Terracotta-trimmed eaves & natural boulder garden steps',
      'Protected sun-shaded glass clerestory above main portico',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'sebastian-residence',
    category: 'Residential',
    status: 'Completed • 1997–1998',
    title: 'Mr. Sebastian Residence',
    location: 'Ingleby, Kodaikanal',
    area: '6,000 Sq.Ft.',
    topology: 'Residence • Mr. Sebastian',
    duration: '1997 – 1998 • ₹45 Lakhs',
    image: sebastianResidenceImg,
    images: buildProjectGallery('sebastian-residence', [sebastianResidenceImg]),
    alt: 'Granite cottage with timber-framed windows and Mangalore tiles at Ingleby, Kodaikanal',
    summary:
      'Classic heritage-inspired granite and teak bungalow nestled beneath tall forest trees, anchored by a long glazed timber sunroom.',
    challenge:
      'Protecting intricate woodwork and generous stone wall planes from persistent woodland shade and highland dampness.',
    solution:
      'Crafted thick hand-laid rubble stone facades, ventilated pitched clay tile roofs, and generous multi-pane hardwood casements.',
    highlights: [
      'Hand-carved scalloped timber fascia & gable finials',
      'Wraparound multi-pane glazed wooden conservatory sunroom',
      'Projecting hexagonal stone bay windows overlooking lawn',
      'Brick fireplace chimney & dressed granite entry steps',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'ramanujam-sridhar-residence',
    category: 'Residential',
    status: 'Completed • 1998–1999',
    title: 'Mr. Ramanujam Sridhar Residence',
    location: 'Wydra, Kodaikanal',
    area: '2,800 Sq.Ft.',
    topology: 'Residence • Mr. Ramanujam Sridhar',
    duration: '1998 – 1999 • ₹25 Lakhs',
    image: ramanujamResidenceImg,
    images: buildProjectGallery('ramanujam-sridhar-residence', [ramanujamResidenceImg]),
    alt: 'Granite stone residence behind gated compound wall at Wydra, Kodaikanal',
    summary:
      'Private gated granite bungalow featuring double-gabled stone elevations, recessed covered porch, and mature terraced flower beds.',
    challenge:
      'Securing privacy and driveway gradient along a sunken roadside plot backed by an adjoining retaining boundary.',
    solution:
      'Constructed a raised rubble-stone compound wall with pillared lanterns, sloped concrete driveway, and overhanging green-trimmed eaves.',
    highlights: [
      'Full random-rubble stone front gable & recessed foyer porch',
      'Raised stone perimeter retaining wall with built-in planter bed',
      'Custom forest-green timber picket entry gate & pillar lanterns',
      'Pitched metal roofing accented with decorative bargeboards',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'ramesh-residence',
    category: 'Residential',
    status: 'Completed • 2000–2001',
    title: 'Mr. Ramesh Residence',
    location: 'Wydra, Kodaikanal',
    area: '3,000 Sq.Ft.',
    topology: 'Residence • Mr. Ramesh',
    duration: '2000 – 2001 • ₹32 Lakhs',
    image: rameshResidenceImg,
    images: buildProjectGallery('ramesh-residence', [rameshResidenceImg]),
    alt: 'Stone-clad hillside home with bay windows and perimeter balcony at Wydra, Kodaikanal',
    summary:
      'Slope-elevated granite residence designed with multi-angled projecting bay windows and broad terraced outdoor walkways.',
    challenge:
      'Holding back loose hillside soil on a steep approach while creating level outdoor sit-outs with open valley panoramas.',
    solution:
      'Built heavy stepped stone substructure plinths connected by external staircases, lattice masonry balustrades, and deep projecting white eaves.',
    highlights: [
      'Cantilevered projecting corner bay windows across two wings',
      'Ornamental white masonry-lattice veranda balustrades',
      'Elevated granite retaining plinth & stepped garden access',
      'Twin coursed stone entrance gate pillars with timber leaves',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'malathi-natarajan-residence',
    category: 'Residential',
    status: 'Completed • 2003–2004',
    title: "Mrs. Malathi Natarajan's Residence",
    location: 'Samyuktha Foundation, Kodaikanal',
    area: '2,600 Sq.Ft.',
    topology: 'Residence • Mrs. Malathi Natarajan',
    duration: '2003 – 2004 • ₹25 Lakhs',
    image: malathiResidenceImg,
    images: buildProjectGallery('malathi-natarajan-residence', [malathiResidenceImg]),
    alt: 'Exposed red-brick and stone residence with pitched roof at Samyuktha Foundation, Kodaikanal',
    summary:
      'Two-storey exposed wire-cut brick and granite family residence designed around open-plan timber-raftered dining and stone living spaces.',
    challenge:
      'Achieving warm interior acoustics and natural cross-ventilation while guarding high brick walls against seasonal driving rain.',
    solution:
      'Paired granite corner pilasters and raised stone substructure drainage plinths with double-height timber-lined roofs and brick partition counters.',
    highlights: [
      'Exposed timber-truss ceiling & split-level open brick kitchen',
      'Feature random-rubble interior stone wall in main living hall',
      'Full-length upper deck with cross-braced metal balcony railing',
      'Double-tiered ventilated pitched clay tile roof & stone stack',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'sarangi-residence',
    category: 'Residential',
    status: 'Completed • 2011–2012',
    title: 'Mr. Sarangi Residence',
    location: 'Building Society, Kodaikanal',
    area: '2,500 Sq.Ft.',
    topology: 'Residence • Mr. Sarangi',
    duration: '2011 – 2012 • ₹40 Lakhs',
    image: sarangiResidenceImg,
    images: buildProjectGallery('sarangi-residence', [sarangiResidenceImg]),
    alt: 'Stone hillside cottage overlooking green valley peaks at Building Society, Kodaikanal',
    summary:
      'Intimate mountain stone cottage positioned along an open grassy slope to frame panoramic views across distant forested ridges.',
    challenge:
      'Providing gentle pedestrian access down an ungraded lawn slope to a secluded lower-level entrance doorway.',
    solution:
      'Crafted stepped brick-and-flagstone garden walkways lined with bollard lights leading directly to a covered granite porch.',
    highlights: [
      'Flagstone & brick stepped garden walkway with pathway bollards',
      'Coarse-dressed granite walling with pitched terracotta tile roof',
      'Sheltered valley-facing entrance portico & external stairs',
      'Exposed brick chimney stack overlooking the grassy incline',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'balachandran-residence',
    category: 'Residential',
    status: 'Completed • 2017–2018',
    title: 'Mr. Balachandran Residence',
    location: 'Pambarpuram, Kodaikanal',
    area: '2-Level Hill Home',
    topology: 'Residence • Mr. Balachandran',
    duration: '2017 – 2018 • ₹40 Lakhs',
    image: balachandranResidenceImg,
    images: buildProjectGallery('balachandran-residence', [balachandranResidenceImg]),
    alt: 'Hillside house with warm terracotta wall panels and white framing in Pambarpuram, Kodaikanal',
    summary:
      'Roadside two-level hillside residence featuring geometric terracotta panel infill framed by crisp white reinforced concrete bands.',
    challenge:
      'Shielding the lower storey from hillside seepage and road splashes along a terraced plot boundary.',
    solution:
      'Built a stepped stone perimeter wall and elevated veranda walkways beneath continuous clay-tiled pitched roof overhangs.',
    highlights: [
      'Textured terracotta panel walls framed in clean white plaster',
      'Twin stacked balconies with minimalist steel railings',
      'Covered red-roofed side carport & sliding green steel gate',
      'Patterned stone boundary wall with elevated water-tank tower',
    ],
    serviceType: 'Residential Construction',
  },
  {
    id: 'coakers-walk-landmark',
    category: 'Civic Landmarks',
    status: 'Completed • 2009–2011',
    title: "Coaker's Walk Entry Archways & View Deck",
    location: "Coaker's Walk, Kodaikanal",
    area: 'View Deck & 2 Archways',
    topology: 'Public Civic Landmarks',
    duration: '2009 – 2011 • ₹40 Lakhs',
    image: coakersViewDeckImg,
    images: buildProjectGallery('coakers-walk-landmark', [coakersViewDeckImg, coakersArchwayImg]),
    alt: "Coaker's Walk entry archways and cliffside promenade in Kodaikanal",
    summary:
      "Iconic civic enhancements along Coaker's Walk promenade, comprising an elevated valley-viewing pavilion and both sculpted ceremonial entrance archways.",
    challenge:
      'Erecting deep pier foundations on an almost vertical rocky drop while keeping pedestrian access safe amid thick fog and tourist crowds.',
    solution:
      'Anchored multi-column reinforced concrete piers below the cliff crest for the View Deck (₹30L) alongside twin textured bilingual Entry Archways (₹10L).',
    highlights: [
      'Elevated steel-framed glass observation pavilion above cloud line',
      'Cliff-anchored multi-storey concrete substructure piers',
      'Twin sculpted tree-bark & foliage bilingual entrance archways',
      'Perimeter steel guard fencing & promenade spectator seating',
    ],
    serviceType: 'Infrastructure Development',
  },
  {
    id: 'moonjikal-gallery',
    category: 'Civic Landmarks',
    status: 'Completed • 2010–2011',
    title: 'Moonjikal Municipal Gallery',
    location: 'Moonjikal, Kodaikanal',
    area: 'Public Spectator Gallery',
    topology: 'Civic Grandstand & Field Wall',
    duration: '2010 – 2011 • ₹70 Lakhs',
    image: moonjikalGalleryImg,
    images: buildProjectGallery('moonjikal-gallery', [moonjikalGalleryImg]),
    alt: 'Stepped public sports gallery and grandstand at Moonjikal, Kodaikanal',
    summary:
      'Covered public spectator grandstand overlooking the municipal sports ground, designed for civic events, tournaments, and community gatherings.',
    challenge:
      'Cutting tiered seating safely into an active hillside embankment surrounded by access roads and adjoining perimeter retaining walls.',
    solution:
      'Poured reinforced stepped seating tiers backed by masonry retaining embankments and topped with a wide clay-tiled colonnade roof.',
    highlights: [
      'Multi-tier concrete spectator steps spanning the hillside edge',
      'Full-width terracotta-tiled canopy supported on round columns',
      'Integrated lower masonry retaining wall along the playing field',
      'Stepped hillside pedestrian staircases connecting upper roads',
    ],
    serviceType: 'Institutional Buildings',
  },
  {
    id: 'silver-cascade-entrance-archway',
    category: 'Civic Landmarks',
    status: 'Completed • 2015',
    title: 'Kodaikanal Entrance Archway',
    location: 'Silver Cascade, Kodaikanal',
    area: 'Highway Entry Gateway',
    topology: 'Twin-Bay Civic Archway',
    duration: '2015 • ₹20 Lakhs',
    image: silverCascadeArchImg,
    images: buildProjectGallery('silver-cascade-entrance-archway', [silverCascadeArchImg]),
    alt: 'Kodaikanal Municipality entrance archway at Silver Cascade',
    summary:
      'Monumental three-bay gateway greeting incoming travelers along the main hill approach into Kodaikanal.',
    challenge:
      'Spanning multi-lane highway traffic and check-post booths smoothly without interrupting daily vehicle flow on the narrow mountain pass.',
    solution:
      'Constructed deep granite-clad reinforced concrete piers, covered central steel truss bays, and triple Mangalore-tiled turret roofs.',
    highlights: [
      'Granite-tiled monumental columns framing three traffic lanes',
      'Triple pitched terracotta-tiled pagoda roof towers',
      'Integrated concrete medians, traffic bays & timber soffit',
      'Reinforced hillside stone embankment lining the approach lane',
    ],
    serviceType: 'Infrastructure Development',
  },
  {
    id: 'thandigudi-steel-bridge',
    category: 'Infrastructure',
    status: 'Completed • 2021',
    title: 'Kallakinaru Steel Bridge',
    location: 'Kallakinaru, Thandigudi',
    area: 'Stream Crossing Truss',
    topology: 'Structural Steel Bridge',
    duration: '2021 • ₹15 Lakhs',
    image: thandigudiBridgeImg,
    images: buildProjectGallery('thandigudi-steel-bridge', [thandigudiBridgeImg]),
    alt: 'White structural steel bridge spanning rocky mountain stream at Kallakinaru, Thandigudi',
    summary:
      'All-weather structural steel pedestrian and light-utility bridge spanning the rocky forest stream bed at Kallakinaru.',
    challenge:
      'Clearing uneven granite boulders and seasonal flash stream surges while avoiding mid-channel obstruction.',
    solution:
      'Anchored reinforced concrete pedestals into exposed stream bedrock supporting diagonal V-braced white steel trusses and end abutments.',
    highlights: [
      'Diagonal steel V-strut supports resting on riverbed piers',
      'Reinforced concrete bank abutments keyed into sloped earth',
      'Full-length protective white steel guardrails & ramped approach',
      'Weather-sealed anti-corrosion structural steel coating',
    ],
    serviceType: 'Infrastructure Development',
  },
  {
    id: 'bitumen-roadwork-misty-iia',
    category: 'Infrastructure',
    status: 'Completed • Roadworks',
    title: 'Bitumen Roadwork – Misty Mountain & IIA',
    location: 'Misty Mountain & IIA Campus, Kodaikanal',
    area: 'Campus & Estate Roads',
    topology: 'Bitumen Roadwork & Drainage',
    duration: 'Hillside Paving Infrastructure',
    image: bitumenRoadworkImg,
    images: buildProjectGallery('bitumen-roadwork-misty-iia', [bitumenRoadworkImg]),
    alt: 'Freshly laid bitumen road junction with storm cross-drainage grate at Kodaikanal campus',
    summary:
      'Precision asphalt surfacing and stormwater cross-drainage infrastructure connecting steep internal estate drives and campus roads.',
    challenge:
      'Compacting winding woodland roads under heavy rainfall runoff that rapidly erodes unsealed gravel carriageways.',
    solution:
      'Laid graded crushed-stone aggregate bases rolled with tandem drum rollers, sealed with dense bitumen wearing courses and steel trench grates.',
    highlights: [
      'Multi-layer crushed stone sub-base & hot bitumen resurfacing',
      'Heavy-duty steel cross-drainage grates at sloped junctions',
      'Drum-roller compacted asphalt shoulders along forest curves',
      'Reinforced stone-pitched side gutters preventing edge washout',
    ],
    serviceType: 'Infrastructure Development',
  },
];
