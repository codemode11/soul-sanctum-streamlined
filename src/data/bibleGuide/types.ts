export type Testament = 'Old Testament' | 'New Testament';

export type BookSection =
  | 'Pentateuch'
  | 'Historical Books'
  | 'Wisdom & Poetry'
  | 'Major Prophets'
  | 'Minor Prophets'
  | 'Gospels'
  | 'Acts of the Apostles'
  | 'Pauline Epistles'
  | 'Catholic Epistles'
  | 'Prophetic Apocalypse';

export type ArtworkMedium =
  | 'Painting'
  | 'Sculpture'
  | 'Architecture'
  | 'Artifact & Manuscript'
  | 'Fresco & Mosaic'
  | 'Illustration (Botticelli Style)'
  | 'Illustration (Caravaggio Style)';

export interface BibleGuideBook {
  /** 1-based canonical Catholic order (1 = Genesis .. 73 = Revelation) */
  order: number;
  slug: string;
  name: string;
  latinName: string;
  abbreviation: string;
  testament: Testament;
  section: BookSection;
  isDeuterocanonical: boolean;
  chaptersCount: number;

  /** Establishing real museum artwork, sculpture, building, or artifact */
  imageSlug: string;
  imageWikiTitle: string;
  imageFallbackTitles?: string[];
  imageLocalFallback?: string;
  imageTitle: string;
  imageAttribution: string;
  imageMedium: ArtworkMedium;

  /** Bibliographic & historical dossier */
  author: string;
  dateWritten: string;

  /** Opening focal quotation */
  quotation: {
    text: string;
    reference: string;
  };

  /** Core editorial exposition */
  summary: string;
  mainMessage: string;
  pointsToJesus: string;
  usedInNewTestament: string;
  mainCharacters: string[];
  majorChapters: string[];
  difficultPassages: string;
  catholicBeliefsAndDogmas: string;
  inspirationalLines: string[];

  /** Page-to-page continuous timeline from Genesis to Revelation */
  timelinePeriod: number; // 1..12 salvation history periods
  timelineEra: string;
  timelineDate: string;
  timelineEvent: string;
  timelineTransition: string;
}

export interface CanonHistorySection {
  number: string;
  period: string;
  title: string;
  subtitle: string;
  body: string[];
  keyFact: string;
  imageSlug: string;
  imageWikiTitle: string;
  imageTitle: string;
  imageAttribution: string;
  imageMedium: ArtworkMedium;
}

export interface SalvationHistoryEra {
  period: number;
  name: string;
  dateRange: string;
  booksRange: string;
  covenantMediator: string;
  summary: string;
  keyMilestone: string;
  color: string;
  tint: string;
  borderColor: string;
  textColor: string;
  onColor: string;
}
