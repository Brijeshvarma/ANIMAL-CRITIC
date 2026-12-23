import {
  ActionItem,
  AchievementBadge,
  BiomeEnvironment,
  ConservationNewsItem,
  IUCNCategoryInfo,
  IUCNCriterion,
  ThreatInfo,
} from '../types/wildlife';

export const HERO_PANORAMA_URL = '/src/assets/images/hero_wildlife_panorama_1797524474004.jpg';

export const BIOMES: BiomeEnvironment[] = [
  {
    id: 'arctic-antarctica',
    index: '01',
    name: 'Arctic & Antarctica',
    subtitle: 'Sea Ice Frontiers & Polar Oceans',
    description:
      'At the ends of the Earth, sea ice dictates the rhythm of survival. Polar bears, narwhals, and emperor penguins navigate rapidly warming waters and shifting pack ice.',
    imageUrl: '/src/assets/images/biome_arctic_antarctica_1797524461019.jpg',
    cropFrame: true,
    ambienceType: 'arctic',
    accentColor: '#317D91',
    atmosphereType: 'snow',
  },
  {
    id: 'asia',
    index: '02',
    name: 'Asia',
    subtitle: 'Himalayan Peaks to Emerald Rainforests',
    description:
      'From snow-crowned Asian ridges to ancient bamboo sanctuaries and Sunda tropical jungles, Asia shelters some of Earth’s most iconic yet fragmented wildlife.',
    imageUrl: '/src/assets/images/biome_asia_forest_1797524458638.jpg',
    cropFrame: false,
    ambienceType: 'forest',
    accentColor: '#163D32',
    atmosphereType: 'mist',
  },
  {
    id: 'africa',
    index: '03',
    name: 'Africa',
    subtitle: 'Acacia Savannas & Cloud Highlands',
    description:
      'Across vast sunlit grasslands and misty volcanic forests, elephants, lions, giraffes, rhinos, and mountain gorillas sustain ecosystems forged over millennia.',
    imageUrl: '/src/assets/images/biome_africa_savanna_1797524460815.jpg',
    cropFrame: true,
    ambienceType: 'savanna',
    accentColor: '#967451',
    atmosphereType: 'dust',
  },
  {
    id: 'americas',
    index: '04',
    name: 'North & South America',
    subtitle: 'Amazonian Rivers, Coastal Kelp & Wild Horizons',
    description:
      'From the flooded canopies of the Amazon and misty Pacific kelp beds to the Gulf of California, the Americas bridge extraordinary terrestrial and coastal biodiversity.',
    imageUrl: '/src/assets/images/biome_americas_oceania_1797524462669.jpg',
    cropFrame: false,
    ambienceType: 'birds',
    accentColor: '#163D32',
    atmosphereType: 'canopy',
  },
  {
    id: 'oceania',
    index: '05',
    name: 'Oceania',
    subtitle: 'Ancient Island Refuges & Eucalyptus Bushland',
    description:
      'Isolated across deep ocean basins, Australia and Aotearoa New Zealand evolved unique marsupials and flightless parrots vulnerable to fire, clearing, and introduced predators.',
    imageUrl: '/src/assets/images/biome_americas_oceania_1797524462669.jpg',
    cropFrame: false,
    ambienceType: 'forest',
    accentColor: '#967451',
    atmosphereType: 'coastal',
  },
  {
    id: 'oceans',
    index: '06',
    name: 'Global Oceans',
    subtitle: 'Pelagic Corridors & Sunlit Reefs',
    description:
      'Covering over seventy percent of our planet, the oceans carry migrating blue whales, singing humpbacks, and ancient sea turtles through waters warming and busier than ever.',
    imageUrl: '/src/assets/images/biome_global_oceans_1797524459583.jpg',
    cropFrame: false,
    ambienceType: 'ocean',
    accentColor: '#317D91',
    atmosphereType: 'underwater',
  },
];

export const THREAT_CATEGORIES: ThreatInfo[] = [
  {
    id: 'habitat-destruction',
    title: 'Habitat Destruction',
    shortSummary: 'Forests cleared, wetlands drained, and landscapes fragmented.',
    explanation:
      'Expanding agriculture, logging, mining, highway corridors, and urban sprawl divide once-continuous wild territories into isolated islands too small to sustain viable breeding populations.',
    realWorldExamples: [
      'Lowland rainforest conversion in Borneo and Sumatra isolating orangutans and tigers.',
      'Savanna and grassland fragmentation shrinking migratory corridors for elephants and giraffes.',
      'Coastal mangrove and wetland drainage erasing vital nurseries for shorebirds and amphibians.',
    ],
    solutions: [
      'Establish and enforce protected wildlife corridors linking fragmented reserves.',
      'Support certified deforestation-free agriculture and sustainable forestry.',
      'Restore native plant ecosystems and indigenous-led land stewardship.',
    ],
    accentColor: '#967451',
  },
  {
    id: 'illegal-hunting',
    title: 'Illegal Hunting & Overexploitation',
    shortSummary: 'Poaching, wildlife trafficking, and unsustainable harvesting.',
    explanation:
      'Driven by illicit demand for ivory, rhino horn, pangolin scales, big cat skins, and exotic pets, commercial poaching pushes slow-reproducing species toward sudden collapse.',
    realWorldExamples: [
      'Black rhinoceros targeted relentlessly for keratin horns across sub-Saharan Africa.',
      'Sunda and Chinese pangolins heavily trafficked as the world’s most illegally traded mammals.',
      'Overharvesting of sharks and rays for fins and gill plates faster than populations recover.',
    ],
    solutions: [
      'Strengthen community-based anti-poaching ranger networks and forensic enforcement.',
      'Close domestic and international markets for illegal wildlife products.',
      'Develop sustainable eco-tourism livelihoods that value living wildlife.',
    ],
    accentColor: '#8B3A3A',
  },
  {
    id: 'fishing-bycatch',
    title: 'Fishing Bycatch',
    shortSummary: 'Marine life accidentally trapped in industrial nets and longlines.',
    explanation:
      'Non-selective commercial fishing gear—including gillnets, drift nets, pelagic longlines, and bottom trawls—captures dolphins, whales, sea turtles, sharks, and diving seabirds alongside target catch.',
    realWorldExamples: [
      'Vaquita porpoises in the upper Gulf of California driven below a dozen individuals by illegal gillnets.',
      'Hawksbill and leatherback sea turtles entangled in longlines and discarded ghost nets.',
      'Wandering albatrosses hooked while diving for baited pelagic longline hooks.',
    ],
    solutions: [
      'Mandate turtle excluder devices, acoustic pingers, and bird-scaring streamer lines.',
      'Phase out destructive gillnets in critical marine mammal habitats.',
      'Choose traceable, pole-and-line or low-bycatch certified seafood.',
    ],
    accentColor: '#317D91',
  },
  {
    id: 'climate-change',
    title: 'Climate Change',
    shortSummary: 'Melting sea ice, warming oceans, and shifting seasonal cycles.',
    explanation:
      'Rapid global warming alters sea-ice timing, intensifies droughts and megafires, bleaches coral reefs, and shifts temperature bands faster than many specialized species can migrate or adapt.',
    realWorldExamples: [
      'Shortening Arctic sea-ice seasons starving polar bears and disrupting narwhal ice leads.',
      'Severe Australian bushfires burning millions of hectares of koala eucalyptus habitat.',
      'Warming sand temperatures skewing sea turtle hatchling sex ratios heavily toward females.',
    ],
    solutions: [
      'Accelerate clean renewable energy transitions and slash fossil fuel emissions.',
      'Protect carbon-rich peatlands, old-growth forests, seagrass meadows, and mangroves.',
      'Design climate-resilient protected areas spanning elevation and latitude gradients.',
    ],
    accentColor: '#B86B35',
  },
  {
    id: 'pollution',
    title: 'Pollution',
    shortSummary: 'Plastics, toxic runoff, pesticides, and ocean noise.',
    explanation:
      'Single-use plastics, agricultural nutrient runoff, heavy metals, oil spills, and underwater industrial shipping noise poison food webs and disrupt sensory navigation.',
    realWorldExamples: [
      'Sea turtles ingesting floating plastic bags mistaken for jellyfish.',
      'Agricultural pesticides and urban runoff contaminating amphibian streams like Lake Xochimilco.',
      'Commercial vessel noise masking blue whale and humpback communication across ocean basins.',
    ],
    solutions: [
      'Eliminate single-use plastics and improve circular waste capture before rivers reach seas.',
      'Reduce chemical pesticides and restore riparian buffer wetlands.',
      'Implement quieter ship hull/propeller speeds across whale migration corridors.',
    ],
    accentColor: '#4E7A71',
  },
  {
    id: 'invasive-disease',
    title: 'Invasive Species & Disease',
    shortSummary: 'Introduced predators and pathogens overwhelming native wildlife.',
    explanation:
      'When humans introduce non-native rats, cats, stoats, or novel fungal pathogens to isolated ecosystems, native wildlife that evolved without defenses faces catastrophic decline.',
    realWorldExamples: [
      'Introduced stoats and feral cats devastating flightless kakapo and kiwi in New Zealand.',
      'Chytrid fungus (Batrachochytrium dendrobatidis) causing sharp amphibian declines worldwide.',
      'Devil Facial Tumour Disease spreading across wild Tasmanian devil populations.',
    ],
    solutions: [
      'Maintain strict island biosecurity and predator-free sanctuary islands.',
      'Monitor wildlife health and develop disease-resistant conservation insurance colonies.',
      'Plant native flora and prevent release of non-native pets into local habitats.',
    ],
    accentColor: '#6D5B7B',
  },
];

export const IUCN_CATEGORIES: IUCNCategoryInfo[] = [
  {
    code: 'EX',
    name: 'Extinct',
    riskLevel: 'Zero Known Individuals Remaining',
    description:
      'There is no reasonable doubt that the last individual has died after exhaustive surveys across known and expected habitats.',
    exampleSpecies: 'Passenger Pigeon (Ectopistes migratorius)',
    exampleSpeciesId: 'passenger-pigeon',
    color: '#1C1917',
    textColor: '#F5F0E6',
  },
  {
    code: 'EW',
    name: 'Extinct in the Wild',
    riskLevel: 'Survives Only in Captivity',
    description:
      'Known only to survive in cultivation, in captivity, or as a naturalized population well outside its historic range.',
    exampleSpecies: 'Spix’s Macaw (Cyanopsitta spixii)',
    exampleSpeciesId: 'spixs-macaw',
    color: '#4A2C40',
    textColor: '#F5F0E6',
  },
  {
    code: 'CR',
    name: 'Critically Endangered',
    riskLevel: 'Extremely High Risk of Extinction',
    description:
      'Facing an extremely high risk of extinction in the wild due to severe population decline, tiny range, or acute ongoing threats.',
    exampleSpecies: 'Vaquita (Phocoena sinus)',
    exampleSpeciesId: 'vaquita',
    color: '#A93226',
    textColor: '#FFFFFF',
  },
  {
    code: 'EN',
    name: 'Endangered',
    riskLevel: 'Very High Risk of Extinction',
    description:
      'Facing a very high risk of extinction in the wild with steep population declines or severely fragmented habitats.',
    exampleSpecies: 'Bengal Tiger (Panthera tigris)',
    exampleSpeciesId: 'bengal-tiger',
    color: '#CA6F1E',
    textColor: '#FFFFFF',
  },
  {
    code: 'VU',
    name: 'Vulnerable',
    riskLevel: 'High Risk of Extinction',
    description:
      'Facing a high risk of extinction in the wild if driving pressures such as habitat loss or climate warming persist.',
    exampleSpecies: 'Polar Bear (Ursus maritimus)',
    exampleSpeciesId: 'polar-bear',
    color: '#B7950B',
    textColor: '#09251F',
  },
  {
    code: 'NT',
    name: 'Near Threatened',
    riskLevel: 'Close to Qualifying as Threatened',
    description:
      'Does not currently qualify as Critically Endangered, Endangered, or Vulnerable, but is likely to qualify in the near future.',
    exampleSpecies: 'Emperor Penguin (Aptenodytes forsteri)',
    exampleSpeciesId: 'emperor-penguin',
    color: '#317D91',
    textColor: '#FFFFFF',
  },
  {
    code: 'LC',
    name: 'Least Concern',
    riskLevel: 'Widespread & Relatively Stable',
    description:
      'Evaluated against IUCN criteria and found to have widespread, abundant, or stable populations—yet still requires ongoing stewardship.',
    exampleSpecies: 'Arctic Fox (Vulpes lagopus)',
    exampleSpeciesId: 'arctic-fox',
    color: '#1E6B52',
    textColor: '#FFFFFF',
  },
  {
    code: 'DD',
    name: 'Data Deficient',
    riskLevel: 'Insufficient Scientific Data',
    description:
      'Inadequate information exists to make a direct or indirect assessment of extinction risk; urgently requires field research.',
    exampleSpecies: 'Narwhal (Monodon monoceros — historical DD / Arctic surveys)',
    exampleSpeciesId: 'killer-whale',
    color: '#64748B',
    textColor: '#FFFFFF',
  },
  {
    code: 'NE',
    name: 'Not Evaluated',
    riskLevel: 'Not Yet Assessed by IUCN',
    description:
      'Has not yet been formally evaluated against the IUCN Red List criteria, often representing newly studied or cryptic species.',
    exampleSpecies: 'Newly catalogued deep-sea & invertebrate taxa',
    exampleSpeciesId: 'leafy-seadragon',
    color: '#94A3B8',
    textColor: '#09251F',
  },
];

export const IUCN_CRITERIA: IUCNCriterion[] = [
  {
    code: 'A',
    title: 'Population Size Reduction',
    summary:
      'Measures observed, estimated, inferred, or suspected percentage decline in mature individuals over 10 years or 3 generations.',
  },
  {
    code: 'B',
    title: 'Geographic Range Size & Fragmentation',
    summary:
      'Evaluates Extent of Occurrence (EOO) and Area of Occupancy (AOO) alongside severe fragmentation, continuing decline, or extreme fluctuations.',
  },
  {
    code: 'C',
    title: 'Small Population Size & Decline',
    summary:
      'Applies when total mature individuals fall below critical thresholds (such as <10,000, <2,500, or <250) coupled with ongoing decline.',
  },
  {
    code: 'D',
    title: 'Very Small or Restricted Population',
    summary:
      'Flags species with fewer than 1,000 mature individuals or an extremely restricted geographic footprint vulnerable to sudden events.',
  },
  {
    code: 'E',
    title: 'Quantitative Extinction Risk Analysis',
    summary:
      'Uses stochastic population viability modeling to estimate the probability of extinction in the wild over 10 to 100 years.',
  },
];

export const TAKE_ACTION_ITEMS: ActionItem[] = [
  {
    id: 'avoid-single-use-plastic',
    title: 'Avoid single-use plastic',
    description: 'Replace disposable bags, cutlery, and wrappers with durable alternatives to keep rivers and oceans plastic-free.',
    iconName: 'ShoppingBag',
    category: 'daily',
  },
  {
    id: 'reusable-bottle',
    title: 'Use reusable water bottles',
    description: 'Carry a refillable bottle every day to cut plastic waste entering marine turtle and whale habitats.',
    iconName: 'Droplets',
    category: 'daily',
  },
  {
    id: 'plant-native-trees',
    title: 'Plant native trees',
    description: 'Restore indigenous tree and shrub species that provide authentic shelter and food for local birds and pollinators.',
    iconName: 'Trees',
    category: 'habitat',
  },
  {
    id: 'save-electricity',
    title: 'Save electricity',
    description: 'Turn off unused appliances and embrace energy efficiency to lower emissions driving Arctic and coral warming.',
    iconName: 'Zap',
    category: 'daily',
  },
  {
    id: 'save-water',
    title: 'Save water',
    description: 'Conserve freshwater at home so rivers, wetlands, and amphibian streams retain healthy seasonal flows.',
    iconName: 'Waves',
    category: 'daily',
  },
  {
    id: 'recycle-waste',
    title: 'Recycle household waste',
    description: 'Sort paper, glass, aluminum, and electronics responsibly to reduce raw habitat mining and landfill runoff.',
    iconName: 'Recycle',
    category: 'daily',
  },
  {
    id: 'avoid-littering',
    title: 'Avoid littering',
    description: 'Pack out every wrapper and line on trails and beaches so wild creatures never ingest or tangle in debris.',
    iconName: 'Trash2',
    category: 'habitat',
  },
  {
    id: 'support-conservation',
    title: 'Support wildlife conservation',
    description: 'Back verified local land trusts, community rangers, and scientific conservation organizations.',
    iconName: 'HeartHandshake',
    category: 'advocacy',
  },
  {
    id: 'learn-endangered',
    title: 'Learn about endangered species',
    description: 'Read verified IUCN Red List profiles and understand the ecological role of threatened species.',
    iconName: 'BookOpen',
    category: 'advocacy',
  },
  {
    id: 'share-awareness',
    title: 'Share wildlife awareness',
    description: 'Start conversations with friends, classrooms, and communities about species fighting for survival.',
    iconName: 'Share2',
    category: 'advocacy',
  },
  {
    id: 'respect-habitats',
    title: 'Respect natural habitats',
    description: 'Stay on marked trails and avoid disturbing nesting dunes, coral reefs, and breeding burrows.',
    iconName: 'Compass',
    category: 'habitat',
  },
  {
    id: 'reduce-paper',
    title: 'Reduce unnecessary paper usage',
    description: 'Go digital when possible and choose FSC-certified recycled paper to protect old-growth forest canopies.',
    iconName: 'FileText',
    category: 'daily',
  },
  {
    id: 'sustainable-products',
    title: 'Choose sustainable products',
    description: 'Verify deforestation-free palm oil, shade-grown coffee, and low-bycatch seafood certifications.',
    iconName: 'Leaf',
    category: 'daily',
  },
  {
    id: 'community-cleanups',
    title: 'Participate in community clean-ups',
    description: 'Join neighborhood river, park, or coastal clean-up days to remove hazardous debris firsthand.',
    iconName: 'Users',
    category: 'habitat',
  },
  {
    id: 'keep-water-clean',
    title: 'Keep local water bodies clean',
    description: 'Never pour oils, harsh chemicals, or medications down storm drains connected to streams and coasts.',
    iconName: 'ShieldCheck',
    category: 'habitat',
  },
  {
    id: 'protect-native-plants',
    title: 'Protect native plants',
    description: 'Skip synthetic lawn pesticides and grow native wildflowers that sustain bees, butterflies, and songbirds.',
    iconName: 'Sprout',
    category: 'habitat',
  },
  {
    id: 'respect-wild-animals',
    title: 'Respect wild animals',
    description: 'Observe wildlife from a safe, quiet distance—never feed wild animals or buy wild-caught exotic pets.',
    iconName: 'Binoculars',
    category: 'advocacy',
  },
  {
    id: 'encourage-others',
    title: 'Encourage others to care for nature',
    description: 'Mentor younger explorers and inspire neighbors to see themselves as stewards of one shared planet.',
    iconName: 'Sparkles',
    category: 'advocacy',
  },
];

export const ACHIEVEMENTS: AchievementBadge[] = [
  {
    id: 'first-discovery',
    title: 'First Discovery',
    description: 'Documented your first endangered or iconic species inside the interactive biomes.',
    requirementText: 'Discover 1 species',
  },
  {
    id: 'wildlife-explorer',
    title: 'Wildlife Explorer',
    description: 'Journeyed across continents to catalog ten remarkable species.',
    requirementText: 'Discover 10 species',
  },
  {
    id: 'ocean-guardian',
    title: 'Ocean Guardian',
    description: 'Discovered all seven marine & coastal journey species—from Polar whales to the Vaquita.',
    requirementText: 'Discover all 7 marine journey species',
  },
  {
    id: 'forest-protector',
    title: 'Forest Protector',
    description: 'Discovered all eight woodland & jungle journey species across Asia, Africa, Americas & Oceania.',
    requirementText: 'Discover all 8 forest journey species',
  },
  {
    id: 'nature-champion',
    title: 'Nature Champion',
    description: 'Combined deep curiosity with personal stewardship across species discovery and daily action.',
    requirementText: 'Discover 20+ species & complete 10+ actions',
  },
];

export const BREAKING_NEWS: ConservationNewsItem[] = [
  {
    id: 'news-1',
    region: 'Virunga Massif · Africa',
    headline: 'Sustained veterinary patrols and community stewardship keep Mountain Gorilla populations on a steady recovery path.',
    date: 'IUCN Update',
    speciesId: 'mountain-gorilla',
  },
  {
    id: 'news-2',
    region: 'Gulf of California · Oceans',
    headline: 'Acoustic monitoring urges urgent zero-tolerance gillnet enforcement to safeguard remaining Vaquita porpoises.',
    date: 'Marine Dispatch',
    speciesId: 'vaquita',
  },
  {
    id: 'news-3',
    region: 'Aotearoa New Zealand · Oceania',
    headline: 'Predator-free island sanctuaries sustain record breeding seasons for the critically endangered Kākāpō parrot.',
    date: 'Island Sanctuary',
    speciesId: 'kakapo',
  },
  {
    id: 'news-4',
    region: 'Himalayas & Central Asia',
    headline: 'Cross-border snow leopard telemetry corridors connect high-altitude alpine ranges across twelve nations.',
    date: 'Highland Report',
    speciesId: 'snow-leopard',
  },
  {
    id: 'news-5',
    region: 'Sichuan Reserves · Asia',
    headline: 'Unified Giant Panda National Park links fragmented bamboo corridors, reinforcing Vulnerable recovery status.',
    date: 'Forest Watch',
    speciesId: 'giant-panda',
  },
  {
    id: 'news-6',
    region: 'Southern Ocean · Antarctica',
    headline: 'Satellite colony surveys highlight urgent need to curb warming to protect Emperor Penguin fast-ice breeding grounds.',
    date: 'Polar Bulletin',
    speciesId: 'emperor-penguin',
  },
];
