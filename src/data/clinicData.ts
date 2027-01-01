export type LangIndex = 0 | 1 | 2; // 0 = English, 1 = मराठी, 2 = हिन्दी

export type RateCategory = 'All' | 'Consultation' | 'Diagnostics' | 'Treatment';

export interface WayfindingItem {
  id: string;
  need: string;
  dept: string;
  room: string;
  floor: string;
  waitTime: string;
  hours: string;
  tip: string;
  tags: string[];
}

export interface Doctor {
  id: string;
  name: string;
  dept: string;
  qualifications: string;
  regNo: string;
  experience: string;
  timings: string;
  languages: string;
  availableToday: boolean;
  initials: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface RateItem {
  id: number;
  category: Exclude<RateCategory, 'All'>;
  names: [string, string, string]; // [EN, MR, HI]
  price: number;
  note?: [string, string, string];
}

export interface PatientInfoItem {
  id: string;
  title: string;
  body: string[];
}

export const CLINIC_CONFIG = {
  name: 'Sahyadri Care Clinic',
  shortTag: '✚',
  tagline: 'Community Multi-Speciality Outpatient Clinic',
  emergencyPhone: '108 / +91 20 2555 0199',
  phone: '+91 20 2555 0140',
  email: 'care@sahyadriclinic.example',
  address: '142 Fergusson College Road, Shivajinagar, Pune 411004',
  hours: 'Mon–Sat: 8:00 AM – 8:30 PM · Sun: 9:00 AM – 1:00 PM',
  /** Digits only with country code (e.g. '919820000000'). Leave empty to show interactive preview mode. */
  whatsappNumber: '',
  regNo: 'MH/PNE/CLN/2026-0418',
  year: '2027',
  aboutIntro:
    'Serving families in Shivajinagar and nearby neighbourhoods for over 18 years with honest medical advice, transparent upfront pricing, and zero-confusion clinic wayfinding.',
  stats: [
    { value: '18+', label: 'Years of community care' },
    { value: '12', label: 'Specialist doctors' },
    { value: '14', label: 'OPD & procedure rooms' },
    { value: '24×7', label: 'Urgent triage desk' },
  ],
};

export const WAYFINDING_ITEMS: WayfindingItem[] = [
  {
    id: 'gen-med',
    need: 'Fever, cough or tiredness',
    dept: 'General Medicine',
    room: 'Room 101',
    floor: 'Ground Floor',
    waitTime: '~10 min wait',
    hours: '8:30 AM – 8:00 PM',
    tip: 'Bring your current medicines and any recent blood reports.',
    tags: ['fever', 'cold', 'bp', 'diabetes', 'checkup'],
  },
  {
    id: 'paediatrics',
    need: 'My child is unwell',
    dept: 'Paediatrics',
    room: 'Room 104',
    floor: 'Ground Floor',
    waitTime: '~15 min wait',
    hours: '9:00 AM – 7:00 PM',
    tip: 'Bring the child’s vaccination card and weight record.',
    tags: ['child', 'baby', 'vaccine', 'cough', 'growth'],
  },
  {
    id: 'gynaecology',
    need: 'Periods or pregnancy',
    dept: 'Gynaecology',
    room: 'Room 202',
    floor: '1st Floor (Lift B)',
    waitTime: '~20 min wait',
    hours: '9:30 AM – 6:30 PM',
    tip: 'Bring earlier ultrasound scans or prescription notes, if any.',
    tags: ['pregnancy', 'maternity', 'scan', 'pcos'],
  },
  {
    id: 'orthopaedics',
    need: 'Joint, back or bone pain',
    dept: 'Orthopaedics',
    room: 'Room 205',
    floor: '1st Floor (Lift B)',
    waitTime: '~15 min wait',
    hours: '10:00 AM – 7:30 PM',
    tip: 'Bring old X-rays or MRI films if you have them.',
    tags: ['knee', 'back', 'fracture', 'sprain', 'pain'],
  },
  {
    id: 'gastro',
    need: 'Acidity or stomach pain',
    dept: 'Gastroenterology',
    room: 'Room 208',
    floor: '1st Floor (Lift B)',
    waitTime: '~15 min wait',
    hours: '10:30 AM – 5:30 PM',
    tip: 'Note when the pain starts, what you ate, and any relief from antacids.',
    tags: ['acidity', 'stomach', 'digestion', 'liver'],
  },
  {
    id: 'neurology',
    need: 'Headache or dizziness',
    dept: 'Neurology',
    room: 'Room 301',
    floor: '2nd Floor (Lift A)',
    waitTime: '~20 min wait',
    hours: '11:00 AM – 5:00 PM',
    tip: 'Note how often episodes happen and any triggers like bright light.',
    tags: ['migraine', 'vertigo', 'nerve', 'headache'],
  },
  {
    id: 'diagnostics',
    need: 'I need a test or scan',
    dept: 'Diagnostics',
    room: 'Wing B',
    floor: 'Ground Floor',
    waitTime: '~5 min wait',
    hours: '7:30 AM – 7:30 PM',
    tip: 'Bring the doctor’s requisition note. Ask at the desk if fasting is required.',
    tags: ['blood', 'cbc', 'xray', 'ecg', 'lab'],
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-deshmukh',
    name: 'Dr. Ananya Deshmukh',
    dept: 'General Medicine',
    qualifications: 'MBBS, MD (Internal Medicine)',
    regNo: 'MMC-2014/08/4129',
    experience: '12 yrs exp.',
    timings: 'Mon–Sat · 9:00 AM – 2:00 PM',
    languages: 'English, मराठी, हिन्दी',
    availableToday: true,
    initials: 'AD',
  },
  {
    id: 'dr-kulkarni',
    name: 'Dr. Rohan Kulkarni',
    dept: 'Paediatrics',
    qualifications: 'MBBS, DCH, DNB (Paediatrics)',
    regNo: 'MMC-2016/03/2871',
    experience: '10 yrs exp.',
    timings: 'Mon–Sat · 10:00 AM – 6:00 PM',
    languages: 'English, मराठी, हिन्दी',
    availableToday: true,
    initials: 'RK',
  },
  {
    id: 'dr-joshi',
    name: 'Dr. Meera Joshi',
    dept: 'Gynaecology',
    qualifications: 'MBBS, MS (Obs & Gynae)',
    regNo: 'MMC-2012/11/1904',
    experience: '14 yrs exp.',
    timings: 'Mon–Fri · 9:30 AM – 5:30 PM',
    languages: 'English, मराठी, हिन्दी',
    availableToday: true,
    initials: 'MJ',
  },
  {
    id: 'dr-patil',
    name: 'Dr. Vikram Patil',
    dept: 'Orthopaedics',
    qualifications: 'MBBS, MS (Orthopaedics)',
    regNo: 'MMC-2015/06/3310',
    experience: '11 yrs exp.',
    timings: 'Mon–Sat · 11:00 AM – 7:00 PM',
    languages: 'English, मराठी, हिन्दी',
    availableToday: false,
    initials: 'VP',
  },
  {
    id: 'dr-nair',
    name: 'Dr. Priya Nair',
    dept: 'Gastroenterology',
    qualifications: 'MBBS, MD, DM (Gastroenterology)',
    regNo: 'MMC-2017/01/5042',
    experience: '9 yrs exp.',
    timings: 'Tue–Sat · 10:30 AM – 5:00 PM',
    languages: 'English, हिन्दी, മലയാളം',
    availableToday: true,
    initials: 'PN',
  },
  {
    id: 'dr-sharma',
    name: 'Dr. Kabir Sharma',
    dept: 'Neurology',
    qualifications: 'MBBS, MD, DM (Neurology)',
    regNo: 'MMC-2013/09/2198',
    experience: '13 yrs exp.',
    timings: 'Mon, Wed, Fri · 11:00 AM – 4:30 PM',
    languages: 'English, हिन्दी',
    availableToday: true,
    initials: 'KS',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'consultations',
    title: 'Consultations',
    description: 'Scheduled OPD and walk-in specialist visits with clear room wayfinding.',
    highlights: ['General & Family Medicine', '6 In-house Specialities', 'Digital Visit Summary'],
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics',
    description: 'Same-day pathology, digital X-ray, and 12-lead ECG on the ground floor.',
    highlights: ['NABL-partnered Lab', 'Reports on WhatsApp', 'Morning Fasting Slots'],
  },
  {
    id: 'treatments',
    title: 'Treatments',
    description: 'Clean day-care bay for dressings, nebulisation, IV fluids, and minor procedures.',
    highlights: ['Sterile Dressing Room', 'Nebulisation & BP Check', 'Vaccination Corner'],
  },
  {
    id: 'facilities',
    title: 'Facilities',
    description: 'Designed for seniors, parents with strollers, and wheelchair accessibility.',
    highlights: ['Step-free Ramp & Lift', 'In-house Pharmacy', '2-Wheeler & Car Parking'],
  },
];

export const LANGUAGES: { code: LangIndex; label: string }[] = [
  { code: 0, label: 'English' },
  { code: 1, label: 'मराठी' },
  { code: 2, label: 'हिन्दी' },
];

export const RATE_CATEGORIES: RateCategory[] = ['All', 'Consultation', 'Diagnostics', 'Treatment'];

export const RATE_LIST: RateItem[] = [
  {
    id: 0,
    category: 'Consultation',
    names: ['General consultation', 'सामान्य तपासणी', 'सामान्य परामर्श'],
    price: 300,
    note: ['15–20 min OPD', '१५–२० मिनिटे OPD', '15–20 मिनट OPD'],
  },
  {
    id: 1,
    category: 'Consultation',
    names: ['Specialist consultation', 'तज्ज्ञ डॉक्टरांची तपासणी', 'विशेषज्ञ परामर्श'],
    price: 500,
    note: ['Paediatrics / Gynae / Ortho', 'बालरोग / स्त्रीरोग / अस्थिरोग', 'बाल / स्त्री / हड्डी रोग'],
  },
  {
    id: 2,
    category: 'Consultation',
    names: ['Follow-up visit (within 7 days)', 'पुनर्तपासणी (७ दिवसांत)', 'अनुवर्ती परामर्श (7 दिनों में)'],
    price: 200,
    note: ['Same department', 'त्याच विभागासाठी', 'उसी विभाग के लिए'],
  },
  {
    id: 3,
    category: 'Diagnostics',
    names: ['Blood test (CBC)', 'रक्त तपासणी (CBC)', 'रक्त जाँच (CBC)'],
    price: 350,
    note: ['Report in 4 hrs', '४ तासांत अहवाल', '4 घंटे में रिपोर्ट'],
  },
  {
    id: 4,
    category: 'Diagnostics',
    names: ['Fasting Blood Sugar (FBS)', 'उपाशीपोटी रक्तातील साखर', 'खाली पेट शुगर जाँच'],
    price: 120,
    note: ['8–10 hrs fasting', '८–१० तास उपाशी', '8–10 घंटे खाली पेट'],
  },
  {
    id: 5,
    category: 'Diagnostics',
    names: ['HbA1c (3-month sugar)', 'HbA1c (३ महिन्यांची साखर)', 'HbA1c (3 महीने की शुगर)'],
    price: 450,
    note: ['No fasting needed', 'उपाशी राहण्याची गरज नाही', 'खाली पेट जरूरी नहीं'],
  },
  {
    id: 6,
    category: 'Diagnostics',
    names: ['Digital X-ray (Single view)', 'डिजिटल एक्स-रे', 'डिजिटल एक्स-रे'],
    price: 500,
    note: ['Immediate film + print', 'त्वरित रिपोर्ट', 'तुरंत रिपोर्ट'],
  },
  {
    id: 7,
    category: 'Diagnostics',
    names: ['12-Lead ECG', 'ई.सी.जी. (ECG)', 'ई.सी.जी. (ECG)'],
    price: 250,
    note: ['Takes 5 minutes', '५ मिनिटांत तपासणी', '5 मिनट में जाँच'],
  },
  {
    id: 8,
    category: 'Treatment',
    names: ['Sterile wound dressing', 'जखमेवर ड्रेसिंग', 'घाव की ड्रेसिंग'],
    price: 150,
    note: ['Minor wound care', 'किरकोळ जखमेसाठी', 'सामान्य ड्रेसिंग'],
  },
  {
    id: 9,
    category: 'Treatment',
    names: ['Nebulisation session', 'नेब्युलायझेशन', 'नेब्युलाइज़ेशन'],
    price: 180,
    note: ['Includes disposable mask', 'मास्कसह', 'मास्क सहित'],
  },
  {
    id: 10,
    category: 'Treatment',
    names: ['Blood pressure & SpO2 check', 'रक्तदाब व ऑक्सिजन तपासणी', 'बीपी और ऑक्सीजन जाँच'],
    price: 50,
    note: ['Walk-in nurse desk', 'नर्स डेस्कवर उपलब्ध', 'नर्स डेस्क पर उपलब्ध'],
  },
];

export const UI_COPY = {
  rateHeading: ['Rate list', 'दरपत्रक', 'दर सूची'] as [string, string, string],
  searchPlaceholder: ['Search a service…', 'सेवा शोधा…', 'सेवा खोजें…'] as [string, string, string],
  slipTitle: ['Your visit slip', 'तुमची व्हिजिट स्लिप', 'आपकी विज़िट स्लिप'] as [string, string, string],
  slipEmpty: [
    'Tap any service on the left to build an estimate.',
    'अंदाजपत्रक तयार करण्यासाठी डावीकडील सेवा निवडा.',
    'अनुमान बनाने के लिए बाईं ओर से सेवा चुनें।',
  ] as [string, string, string],
  totalLabel: ['Total', 'एकूण', 'कुल'] as [string, string, string],
  bookSlip: ['Book with this slip', 'या स्लिपसह बुक करा', 'इस स्लिप के साथ बुक करें'] as [string, string, string],
  clearSlip: ['Clear', 'पुसा', 'साफ़ करें'] as [string, string, string],
  printSlip: ['Print slip', 'प्रिंट करा', 'प्रिंट करें'] as [string, string, string],
};

export const PATIENT_INFO: PatientInfoItem[] = [
  {
    id: 'rights',
    title: 'Patient rights',
    body: [
      'Clear information about your diagnosis, treatment options, informed consent, privacy of records, and the right to a second opinion.',
    ],
  },
  {
    id: 'grievance',
    title: 'Grievance contact',
    body: ['Mrs. Kavita Gokhale (Patient Relations)', '+91 20 2555 0145 · feedback@sahyadriclinic.example'],
  },
  {
    id: 'registration',
    title: 'Clinic registration',
    body: ['Pune Municipal Corporation Health Dept.', `Reg. No. ${CLINIC_CONFIG.regNo} · Valid till Dec 2029`],
  },
  {
    id: 'policies',
    title: 'Billing & privacy policies',
    body: [
      'Itemised receipts are issued for every payment. Lab cancellations before sample collection receive a 100% refund.',
    ],
  },
];

export const DEPARTMENTS = WAYFINDING_ITEMS.map((w) => w.dept);
