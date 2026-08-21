export type Language = 'bg' | 'en';

export interface Milestone {
  year: string;
  titleBg: string;
  titleEn: string;
  descriptionBg: string;
  descriptionEn: string;
  iconType: 'founding' | 'book' | 'theatre' | 'museum' | 'building' | 'jubilee';
}

export interface Ensemble {
  id: string;
  nameBg: string;
  nameEn: string;
  category: 'music' | 'youth' | 'mens' | 'dance' | 'theatre';
  membersCount: number;
  badgeBg: string;
  badgeEn: string;
  descriptionBg: string;
  descriptionEn: string;
  rehearsalScheduleBg: string;
  rehearsalScheduleEn: string;
  awardsBg: string[];
  awardsEn: string[];
}

export interface LivingCustom {
  id: string;
  orderNumber: number;
  titleBg: string;
  titleEn: string;
  dateBg: string;
  dateEn: string;
  season: 'winter' | 'spring' | 'autumn' | 'all-year';
  descriptionBg: string;
  descriptionEn: string;
  chernevoTraditionBg: string;
  chernevoTraditionEn: string;
  ritualsBg: string[];
  ritualsEn: string[];
  blessingBg: string;
  blessingEn: string;
}

export interface MuseumExhibit {
  id: string;
  titleBg: string;
  titleEn: string;
  periodBg: string;
  periodEn: string;
  category: 'costume' | 'craft' | 'ritual' | 'archive' | 'household';
  donorBg: string;
  donorEn: string;
  descriptionBg: string;
  descriptionEn: string;
  significanceBg: string;
  significanceEn: string;
}

export interface OfficialDocument {
  id: string;
  titleBg: string;
  titleEn: string;
  year: string;
  category: 'report' | 'statute' | 'program' | 'financial';
  fileSize: string;
  docNumber?: string;
  fileUrl?: string;
  fileName?: string;
  descriptionBg: string;
  descriptionEn: string;
  contentSummaryBg?: string[];
  contentSummaryEn?: string[];
}

export interface CulturalEvent {
  id: string;
  titleBg: string;
  titleEn: string;
  date: string;
  time: string;
  locationBg: string;
  locationEn: string;
  category: 'custom' | 'concert' | 'celebration' | 'theatre' | 'gathering';
  descriptionBg: string;
  descriptionEn: string;
  isUpcoming: boolean;
}
