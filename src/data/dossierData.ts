export type ModalKey =
  | 'service'
  | 'commendations'
  | 'training'
  | 'idf'
  | 'serial'
  | 'profile'
  | 'physical'
  | 'rank'
  | 'signature'
  | 'contact'
  | 'verify'
  | 'insignia'
  | 'gallery';

export interface UnitInsignia {
  id: string;
  name: string;
  hebrewName?: string;
  echelon: string;
  imageSrc: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Portrait' | 'Field' | 'Physical' | 'Specimen';
  capturedDate: string;
  caption: string;
  imageSrc: string;
  objectPosition?: string;
}

export interface TrainingEntry {
  id: string;
  course: string;
  category: 'Logistics' | 'Combat' | 'Medical' | 'Marksmanship';
  facility: string;
  year: string;
  qualification: string;
}

export interface DossierProfile {
  referenceId: string;
  classification: string;
  editionNote: string;
  lastUpdated: string;
  verificationStatus: 'Verified & Current';
  fullName: string;
  hebrewSurname: string;
  rank: string;
  rankHebrew: string;
  promotionYear: string;
  serviceNumber: string;
  unit: string;
  command: string;
  division: string;
  mos: string;
  enlistmentDate: string;
  yearsOfService: number;
  currentSector: string;
  deploymentDate: string;
  deploymentHistory: string[];
  disciplinaryRecord: string;
  age: number;
  dateOfBirth: string;
  placeOfBirth: string;
  sex: string;
  nationality: string;
  maritalStatus: string;
  mothersName: string;
  heightCm: number;
  weightKg: number;
  build: string;
  hairColor: string;
  eyeColor: string;
  bloodGroup: string;
  fitnessEvaluation: string;
  medicalClassification: string;
  vaccinations: string;
  languages: string[];
  education: string;
  skills: string[];
  phone: string;
  email: string;
  emergencyContact: string;
  residentialDistrict: string;
  preparedBy: string;
  approvedBy: string;
  nextReview: string;
  securityAssessment: {
    clearance: string;
    reliabilityRating: string;
    vulnerabilityToRecruitment: string;
    insiderThreatPotential: string;
    overallRisk: string;
    summary: string;
  };
  assets: {
    primaryPortrait: string;
    signature: string;
    idfEmblem: string;
  };
}

export const DOSSIER_PROFILE: DossierProfile = {
  referenceId: 'PSB-2026-11-0453',
  classification: 'CONFIDENTIAL · PUBLIC PROFILE EDITION',
  editionNote: 'Public Profile Edition · Sensitive operational details omitted',
  lastUpdated: '05 JAN 2026',
  verificationStatus: 'Verified & Current',
  fullName: 'Lior Yair',
  hebrewSurname: 'יאיר',
  rank: 'Samal (Sergeant)',
  rankHebrew: 'סמל',
  promotionYear: '2022',
  serviceNumber: '7468012',
  unit: '12th Battalion "Barak", Golani Brigade',
  command: 'Northern Command (Pikud Tzafon)',
  division: '36th Division (Ga\'ash)',
  mos: 'Specialized Logistics (Kurs Logistika) — Logistics Training Base (Bahad 6)',
  enlistmentDate: '10 JUN 2016',
  yearsOfService: 10,
  currentSector: 'Gaza',
  deploymentDate: '29 SEP 2024',
  deploymentHistory: [
    'Northern Command sector (2016–2024)',
    'Gaza sector (2024–present)',
  ],
  disciplinaryRecord: 'Clean — no offenses on file',
  age: 29,
  dateOfBirth: '02 OCT 1997',
  placeOfBirth: 'Jerusalem, Israel',
  sex: 'Female',
  nationality: 'Israeli',
  maritalStatus: 'Single',
  mothersName: 'Talia',
  heightCm: 165,
  weightKg: 58,
  build: 'Slim',
  hairColor: 'Light Brown',
  eyeColor: 'Hazel',
  bloodGroup: 'A+ / AO',
  fitnessEvaluation: 'PASS (2026 evaluation)',
  medicalClassification: 'Fit for combat duty — no restrictions',
  vaccinations: 'Current per IDF standards',
  languages: ['Hebrew (Native)', 'English (Professional working proficiency)'],
  education: 'Bagrut (Israeli matriculation certificate)',
  skills: [
    'Specialized logistics operations and supply chain coordination',
    'Squad-level leadership and NCO command',
    'Small-unit tactics and urban operations',
    'Combat lifesaving and casualty evacuation',
    'Weapons maintenance and marksmanship instruction',
  ],
  phone: '+972 553181897',
  email: 'lioryair78@gmail.com',
  emergencyContact: 'Mother (Talia) and father — details on file',
  residentialDistrict: 'Jerusalem District',
  preparedBy: 'Office of Dado Bar Kalifa, Personnel Directorate, IDF',
  approvedBy: 'Maj. Gen. Dado Bar Kalifa, Head of the Personnel Directorate',
  nextReview: '12 months from certification date (05 JAN 2027)',
  securityAssessment: {
    clearance: 'CONFIDENTIAL (standard NCO clearance)',
    reliabilityRating: 'A',
    vulnerabilityToRecruitment: 'LOW',
    insiderThreatPotential: 'LOW',
    overallRisk: 'LOW',
    summary:
      'No derogatory information on file. Profile consistent with a mid-career logistics NCO. Routine periodic review is sufficient.',
  },
  assets: {
    primaryPortrait: '/assets/aistudio/deepseek_20261128_8zcdu6_bd2ea7e7.png',
    signature: '/assets/aistudio/YLoir_988d1e79.png',
    idfEmblem: '/assets/aistudio/deepseek_20261128_5cwqm7_50c8fa56.png',
  },
};

export const UNIT_INSIGNIA: UnitInsignia[] = [
  {
    id: 'golani',
    name: 'Golani Brigade',
    hebrewName: 'חטיבת גולני',
    echelon: '1st Infantry Brigade',
    imageSrc: '/assets/aistudio/deepseek_20261128_srhk2q_506b19fc.png',
    description:
      'Green olive tree emblem on an ochre field symbolizing deep roots and resilience. Assigned brigade for Sgt. Lior Yair.',
  },
  {
    id: 'barak-12',
    name: '12th Battalion "Barak"',
    hebrewName: 'גדוד ברק 12',
    echelon: 'Infantry & Logistics Battalion',
    imageSrc: '/assets/aistudio/IMG_2035_04ed02eb.jpeg',
    description:
      'Battalion shoulder patch featuring the Golani olive tree struck by a crimson lightning bolt ("Barak"). Primary battalion assignment.',
  },
  {
    id: 'division-36',
    name: '36th Division "Ga\'ash"',
    hebrewName: 'עוצבת געש (אוגדה 36)',
    echelon: 'Armored & Combined Arms Division',
    imageSrc: '/assets/aistudio/deepseek_20261128_qvphc4_d264a068.png',
    description:
      'Parent division under Northern Command incorporating the Golani Brigade in combined operations.',
  },
  {
    id: 'northern-command',
    name: 'Northern Command',
    hebrewName: 'פיקוד הצפון',
    echelon: 'Regional Command (Pikud Tzafon)',
    imageSrc: '/assets/aistudio/deepseek_20261128_ebbt65_d7bc2b69.png',
    description:
      'Stag emblem of Pikud Tzafon, overseeing northern operational readiness and Golani Brigade deployments (2016–2024).',
  },
];

export const TRAINING_ENTRIES: TrainingEntry[] = [
  {
    id: 'tr-1',
    course: 'Small Arms Proficiency — Sharpshooter Qualification',
    category: 'Marksmanship',
    facility: 'Golani Brigade Training Wing',
    year: '2025',
    qualification: 'Qualified — Sharpshooter',
  },
  {
    id: 'tr-2',
    course: 'Combat Lifesaver & Field First Aid',
    category: 'Medical',
    facility: 'IDF Medical Corps Field Wing',
    year: '2023',
    qualification: 'Certified Combat Lifesaver',
  },
  {
    id: 'tr-3',
    course: 'Urban Warfare & Close-Sector Logistics Support',
    category: 'Combat',
    facility: 'Ground Forces Urban Training Center',
    year: '2022',
    qualification: 'Completed with Distinction',
  },
  {
    id: 'tr-4',
    course: 'Specialized Logistics Course (Kurs Logistika)',
    category: 'Logistics',
    facility: 'Logistics Training Base (Bahad 6)',
    year: '2016',
    qualification: 'MOS Qualified · Supply & Field Logistics',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'img-1',
    title: 'Official Uniform Portrait (Grey Backdrop)',
    category: 'Portrait',
    capturedDate: '05 JAN 2026',
    caption:
      'Standard personnel identification portrait in service uniform with Golani Brigade and 12th Battalion "Barak" insignia.',
    imageSrc: '/assets/aistudio/deepseek_20261128_8zcdu6_bd2ea7e7.png',
    objectPosition: 'center top',
  },
  {
    id: 'img-2',
    title: 'Battalion Formation & Parade Inspection',
    category: 'Field',
    capturedDate: '29 SEP 2024',
    caption:
      'Full-length field uniform inspection with unit formation prior to Southern Sector / Gaza deployment.',
    imageSrc: '/assets/aistudio/deepseek_20261128_tzy6jw_ba765a6e.png',
    objectPosition: 'center top',
  },
  {
    id: 'img-3',
    title: 'Command Studio Portrait (Blue Backdrop)',
    category: 'Portrait',
    capturedDate: '14 NOV 2025',
    caption:
      'Command archive portrait displaying Hebrew name tape ("יאיר"), IDF emblem ("צה"ל"), brown Golani beret, and brigade insignia.',
    imageSrc: '/assets/aistudio/deepseek_20261128_gp43pv_7184030f.png',
    objectPosition: 'center top',
  },
  {
    id: 'img-4',
    title: 'Biometric & Physical Stature Assessment',
    category: 'Physical',
    capturedDate: '04 JAN 2026',
    caption:
      'Annual medical & physical stature verification record confirming 165 cm height and full combat readiness.',
    imageSrc: '/assets/aistudio/deepseek_20261128_d1lolu_4ec934b3.png',
    objectPosition: 'center top',
  },
  {
    id: 'img-5',
    title: 'Authorized Signature Specimen',
    category: 'Specimen',
    capturedDate: '05 JAN 2026',
    caption:
      'Registered wet-ink signature specimen ("YaLoir") authenticated by the IDF Personnel Directorate.',
    imageSrc: '/assets/aistudio/YLoir_988d1e79.png',
    objectPosition: 'center center',
  },
];
