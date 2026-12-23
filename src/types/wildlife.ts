export type Language = 'en' | 'te' | 'hi';

export type IUCNCode = 'EX' | 'EW' | 'CR' | 'EN' | 'VU' | 'NT' | 'LC' | 'DD' | 'NE';

export type ArchiveRegion =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Oceania'
  | 'Arctic and Antarctica'
  | 'Oceans';

export type ThreatKey =
  | 'habitat-destruction'
  | 'illegal-hunting'
  | 'fishing-bycatch'
  | 'climate-change'
  | 'pollution'
  | 'invasive-disease';

export type BiomeId =
  | 'arctic-antarctica'
  | 'asia'
  | 'africa'
  | 'americas'
  | 'oceania'
  | 'oceans';

export type SoundProfile =
  | 'whale'
  | 'bigcat'
  | 'elephant'
  | 'canid'
  | 'bird'
  | 'primate'
  | 'bear'
  | 'aquatic'
  | 'marsupial'
  | 'reptile'
  | 'ungulate';

export type SilhouetteType =
  | 'polar-bear'
  | 'arctic-fox'
  | 'beluga'
  | 'narwhal'
  | 'penguin'
  | 'snow-leopard'
  | 'giant-panda'
  | 'asian-elephant'
  | 'tiger'
  | 'red-panda'
  | 'orangutan'
  | 'african-elephant'
  | 'lion'
  | 'giraffe'
  | 'rhino'
  | 'gorilla'
  | 'sloth'
  | 'jaguar'
  | 'wolf'
  | 'vaquita'
  | 'sea-otter'
  | 'koala'
  | 'quokka'
  | 'kakapo'
  | 'blue-whale'
  | 'sea-turtle'
  | 'humpback-whale'
  | 'condor'
  | 'pangolin'
  | 'cheetah'
  | 'axolotl'
  | 'albatross'
  | 'lynx'
  | 'kiwi'
  | 'manatee'
  | 'saola'
  | 'amphi-frog'
  | 'oryx'
  | 'hammerhead'
  | 'manta'
  | 'macaw'
  | 'walrus'
  | 'platypus'
  | 'snowy-owl'
  | 'tasmanian-devil'
  | 'monarch'
  | 'puffin'
  | 'thresher-shark';

export interface Species {
  id: string;
  commonName: string;
  scientificName: string;
  status: IUCNCode;
  assessmentDate: string;
  population: string;
  regions: ArchiveRegion[];
  journeyBiome?: BiomeId;
  journeyPosition?: { x: number; y: number }; // percentage inside biome diorama
  habitat: string;
  distribution: string;
  diet: string;
  physicalCharacteristics: string;
  behaviour: string;
  reproduction: string;
  shortDescription: string;
  interestingFacts: string[];
  threats: ThreatKey[];
  threatDetails: string;
  whyItMatters: string;
  conservationEfforts: string;
  howHumansCanHelp: string;
  sources: string[];
  relatedIds: string[];
  soundProfile: SoundProfile;
  soundDescription: string;
  silhouette: SilhouetteType;
  palette: [string, string, string]; // [primary, secondary, accent]
  ecosystemTags: ('ocean' | 'forest' | 'polar' | 'savanna' | 'mountain')[];
}

export interface BiomeEnvironment {
  id: BiomeId;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  cropFrame?: boolean;
  ambienceType: 'arctic' | 'forest' | 'savanna' | 'ocean' | 'birds';
  accentColor: string;
  atmosphereType: 'snow' | 'mist' | 'dust' | 'canopy' | 'coastal' | 'underwater';
}

export interface ThreatInfo {
  id: ThreatKey;
  title: string;
  shortSummary: string;
  explanation: string;
  realWorldExamples: string[];
  solutions: string[];
  accentColor: string;
}

export interface IUCNCategoryInfo {
  code: IUCNCode;
  name: string;
  riskLevel: string;
  description: string;
  exampleSpecies: string;
  exampleSpeciesId: string;
  color: string;
  textColor: string;
}

export interface IUCNCriterion {
  code: 'A' | 'B' | 'C' | 'D' | 'E';
  title: string;
  summary: string;
}

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'daily' | 'habitat' | 'advocacy';
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  requirementText: string;
}

export interface ConservationNewsItem {
  id: string;
  region: string;
  headline: string;
  date: string;
  speciesId: string;
}
