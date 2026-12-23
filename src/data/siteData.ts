export type PageId =
  | 'home'
  | 'about'
  | 'principal'
  | 'vision'
  | 'academics'
  | 'faculty'
  | 'admissions'
  | 'facilities'
  | 'campus-life'
  | 'gallery'
  | 'news'
  | 'notices'
  | 'contact'
  | 'faqs'
  | 'privacy'
  | 'admin';

export interface SchoolProfile {
  name: string;
  brandSubtitle: string;
  domain: string;
  affiliationNo: string;
  schoolCode: string;
  established: string;
  board: string;
  level: string;
  management: string;
  directors: string;
  principalName: string;
  principalQual: string;
  address: string;
  cityLine: string;
  coordinates: string;
  plusCode: string;
  campusArea: string;
  classroomCount: string;
  teacherRatio: string;
  admissionsPhonePrimary: string;
  admissionsPhoneSecondary: string;
  officePhone: string;
  principalPhone: string;
  cbseEmail: string;
  generalEmail: string;
  whatsappDigits: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Classrooms' | 'Events' | 'Campus' | 'Laboratories' | 'Library' | 'Sports';
  caption: string;
  attribution: string;
  src: string | null;
  verified: boolean;
  officialHint?: string;
}

export interface NoticeRecord {
  id: string;
  title: string;
  category: 'Disclosure' | 'Admissions' | 'Academic' | 'General';
  dateLabel: string;
  summary: string;
  pinned?: boolean;
}

export interface NewsEventRecord {
  id: string;
  type: 'News' | 'Event';
  title: string;
  dateLabel: string;
  summary: string;
}

export interface EnquiryRecord {
  id: string;
  kind: 'Admission' | 'Contact';
  name: string;
  studentName?: string;
  grade?: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Reviewed' | 'Contacted';
}

export const INITIAL_SCHOOL_PROFILE: SchoolProfile = {
  name: 'Annex Global School',
  brandSubtitle: 'Annexian · Hajipur, Bihar',
  domain: 'www.annexian.in',
  affiliationNo: '331075',
  schoolCode: '066819',
  established: '2016',
  board: 'Central Board of Secondary Education (CBSE)',
  level: 'Co-Educational Secondary (up to Class 10)',
  management: 'Annex Education Pvt. Ltd.',
  directors: 'Harishchandra Kumar · Shrikant Kumar',
  principalName: 'Dr. Chanda Kumari Ray',
  principalQual: 'M.Com, B.Ed, Doctorate in Education',
  address: 'Daulatpur Chowk, Daulatpur Deoria, NH-22 (Hajipur–Muzaffarpur Road)',
  cityLine: 'Hajipur, Vaishali, Bihar – 844102',
  coordinates: '25.73071° N, 85.24233° E',
  plusCode: '7MQ7P6JR+7W',
  campusArea: '8,457 sq. m.',
  classroomCount: '38',
  teacherRatio: '1 : 1.5',
  admissionsPhonePrimary: '+91 9931060063',
  admissionsPhoneSecondary: '+91 7717738500',
  officePhone: '+91 6202041511',
  principalPhone: '+91 7005219454',
  cbseEmail: '66819@cbseshiksha.in',
  generalEmail: 'helpmeags@gmail.com',
  whatsappDigits: '919931060063',
};

export const PAGE_META: Record<PageId, { title: string; description: string; path: string }> = {
  home: {
    title: 'Annex Global School (Annexian) — Hajipur, Vaishali, Bihar',
    description: 'Official redesigned website for Annex Global School (annexian.in), CBSE-affiliated secondary school (331075) at Daulatpur Chowk, NH-22, Hajipur, Bihar.',
    path: '/',
  },
  about: {
    title: 'About the School — Annex Global School, Hajipur',
    description: 'Institutional overview, governance under Annex Education Pvt. Ltd., and verified CBSE profile of Annex Global School (established 2016).',
    path: '/about',
  },
  principal: {
    title: "Principal's Message — Annex Global School, Hajipur",
    description: 'Academic leadership profile of Dr. Chanda Kumari Ray, Principal of Annex Global School, Hajipur, Vaishali.',
    path: '/principal-message',
  },
  vision: {
    title: 'Vision & Mission — Annex Global School, Hajipur',
    description: 'Core educational commitments guiding teaching, discipline, and student growth at Annex Global School.',
    path: '/vision-mission',
  },
  academics: {
    title: 'Academics — Annex Global School, Hajipur',
    description: 'CBSE co-educational secondary curriculum, digital classroom integration, learning resources, and examination overview.',
    path: '/academics',
  },
  faculty: {
    title: 'Faculty — Annex Global School, Hajipur',
    description: 'Verified CBSE mandatory disclosure staffing structure: 21 PRT, 21 TGT, 1 Special Educator, and 1 Wellness Counsellor.',
    path: '/faculty',
  },
  admissions: {
    title: 'Admissions — Annex Global School, Hajipur',
    description: 'Admission enquiry process, standard documents checklist, office contact numbers, and online enquiry form.',
    path: '/admissions',
  },
  facilities: {
    title: 'Campus & Facilities — Annex Global School, Hajipur',
    description: 'Verified infrastructure including 38 classrooms, digital smart boards, science and computer labs, library, sports, CCTV, and transport.',
    path: '/facilities',
  },
  'campus-life': {
    title: 'Campus Life — Annex Global School, Hajipur',
    description: 'Cultural celebrations, sports participation, Vedic mathematics demos, debates, and student activities.',
    path: '/campus-life',
  },
  gallery: {
    title: 'Gallery — Annex Global School, Hajipur',
    description: 'Authentic Annex Global School photographs and clearly marked slots ready for official campus photography.',
    path: '/gallery',
  },
  news: {
    title: 'News & Events — Annex Global School, Hajipur',
    description: 'Official school announcements, event slots, and academic updates from Annex Global School.',
    path: '/news-events',
  },
  notices: {
    title: 'Notices & Disclosures — Annex Global School, Hajipur',
    description: 'Searchable board of CBSE Mandatory Public Disclosure records and official institutional circulars.',
    path: '/notices',
  },
  contact: {
    title: 'Contact Us — Annex Global School, Hajipur',
    description: 'Verified campus address, desk phone numbers, emails, live map location, and direct message form.',
    path: '/contact',
  },
  faqs: {
    title: 'FAQs — Annex Global School, Hajipur',
    description: 'Frequently asked questions about CBSE affiliation, grade levels, transport, student portal, and admissions.',
    path: '/faqs',
  },
  privacy: {
    title: 'Privacy Policy — Annex Global School, Hajipur',
    description: 'How enquiry submissions, portal access, and local preview data are handled on annexian.in.',
    path: '/privacy',
  },
  admin: {
    title: 'Admin Console (Local Preview) — Annex Global School',
    description: 'Content management preview for notices, news, gallery slots, school details, and enquiry review.',
    path: '/admin',
  },
};

export const INITIAL_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-classroom-real',
    title: 'Classroom Interior',
    category: 'Classrooms',
    caption: 'Classroom interior at Annex Global School, Daulatpur Deoria, Hajipur.',
    attribution: 'Public directory photo via Careers360 listing',
    src: '/src/assets/images/real/c360_classroom.jpg',
    verified: true,
  },
  {
    id: 'gal-event-real',
    title: 'School Event & Award Presentation',
    category: 'Events',
    caption: 'Award presentation ceremony held at Annex Global School, Hajipur.',
    attribution: 'Public directory photo via Justdial listing',
    src: '/src/assets/images/real/jd_campus.jpg',
    verified: true,
  },
  {
    id: 'gal-exterior-slot',
    title: 'Main Building & Exterior',
    category: 'Campus',
    caption: 'Awaiting licensed school-owned high-resolution exterior photograph.',
    attribution: 'Upload original building.jpeg from school archive',
    src: null,
    verified: false,
    officialHint: 'https://www.annexian.in/assets/frontend/frontend/images/building.jpeg',
  },
  {
    id: 'gal-campus-slot',
    title: 'Campus View & Entrance',
    category: 'Campus',
    caption: 'Awaiting licensed school-owned campus and NH-22 entrance photograph.',
    attribution: 'Upload original sc5.jpg from school archive',
    src: null,
    verified: false,
    officialHint: 'https://www.annexian.in/uploads/frontend/gallery_images/sc5.jpg',
  },
  {
    id: 'gal-labs-slot',
    title: 'Science & Computer Laboratories',
    category: 'Laboratories',
    caption: 'Awaiting original photographs of Physics, Chemistry, Biology, and Computer labs.',
    attribution: 'Original school photography required',
    src: null,
    verified: false,
  },
  {
    id: 'gal-library-slot',
    title: 'Library & Reading Resource Center',
    category: 'Library',
    caption: 'Awaiting original photographs of the school library and reading tables.',
    attribution: 'Original school photography required',
    src: null,
    verified: false,
  },
  {
    id: 'gal-sports-slot',
    title: 'Playground & Sports Activities',
    category: 'Sports',
    caption: 'Awaiting original photographs of campus sports fields and athletic events.',
    attribution: 'Original school photography required',
    src: null,
    verified: false,
  },
  {
    id: 'gal-smart-slot',
    title: 'Digital Smart Classroom Session',
    category: 'Classrooms',
    caption: 'Awaiting high-resolution photograph showing projector/smart-board teaching.',
    attribution: 'Original school photography required',
    src: null,
    verified: false,
    officialHint: 'https://www.annexian.in/assets/frontend/frontend/images/cl31.png',
  },
];

export const INITIAL_NOTICES: NoticeRecord[] = [
  {
    id: 'n-1',
    title: 'CBSE Mandatory Public Disclosure (Affiliation No. 331075)',
    category: 'Disclosure',
    dateLabel: 'Standing Record',
    summary: 'Statutory filings—including Trust Deed, Building Safety, Fire Safety, Water & Sanitation, RTE NOC, State NOC, CBSE Grant Letter, and SMC list—are maintained on annexian.in and at the school office.',
    pinned: true,
  },
  {
    id: 'n-2',
    title: 'Teaching Staff Cadre & Ratio Record',
    category: 'Disclosure',
    dateLabel: 'Verified Filing',
    summary: 'Disclosed faculty composition lists 21 Primary Teachers (PRT), 21 Trained Graduate Teachers (TGT), 0 PGT, 1 Special Educator, and 1 Wellness Teacher / Counsellor (ratio 1:1.5).',
  },
  {
    id: 'n-3',
    title: 'Admissions & Seat Availability Enquiry',
    category: 'Admissions',
    dateLabel: 'Office Desk',
    summary: 'Families inquiring about current academic session admission, required documents, and verified fee schedules should contact the Hajipur admissions office directly at +91 9931060063 or +91 7717738500.',
  },
  {
    id: 'n-4',
    title: 'Student & Parents Digital Portal Access',
    category: 'Academic',
    dateLabel: 'Portal Notice',
    summary: 'Enrolled students and guardians access daily homework, holiday homework, class notes, and examination results through the authenticated portal at www.annexian.in.',
  },
  {
    id: 'n-5',
    title: 'Academic Calendar & Fee Structure Circular',
    category: 'General',
    dateLabel: 'Request at Office',
    summary: 'Signed copies of the current academic session calendar and class-wise fee structure are published via the official portal disclosure links and available at the school office.',
  },
];

export const INITIAL_NEWS: NewsEventRecord[] = [
  {
    id: 'ev-1',
    type: 'News',
    title: 'Website Modernization Preview for Annex Global School',
    dateLabel: 'Current Release',
    summary: 'Redesigned institutional layout unifying branding under Annex Global School (annexian.in), desk-labeled contacts, searchable notices, and ready-to-fill official photo slots.',
  },
  {
    id: 'ev-2',
    type: 'Event',
    title: 'Annual Sports, Debates & Academic Exhibitions',
    dateLabel: 'Seasonal Calendar',
    summary: 'Regular student participation activities—including quizzes, debates, exhibitions, cultural programs, and Vedic mathematics sessions—are scheduled via the official session calendar. Exact upcoming dates are published by the school office.',
  },
  {
    id: 'ev-3',
    type: 'News',
    title: 'Original Campus Photography Archive Call',
    dateLabel: 'Media Update',
    summary: 'Administrators can upload high-resolution, school-owned exterior, lab, library, and sports photographs through the Gallery photo manager to replace placeholder frames.',
  },
];

export const STAFF_CADRES = [
  { cadre: 'Primary Teachers (PRT)', count: 21, role: 'Foundational & primary instruction' },
  { cadre: 'Trained Graduate Teachers (TGT)', count: 21, role: 'Middle & secondary classes up to Class 10' },
  { cadre: 'Post Graduate Teachers (PGT)', count: 0, role: 'Confirms secondary-level scope (no Classes 11–12 listed)' },
  { cadre: 'Special Educator', count: 1, role: 'Inclusive learning support' },
  { cadre: 'Wellness Teacher / Counsellor', count: 1, role: 'Student well-being & guidance' },
];

export const HIGHLIGHTS = [
  {
    index: '01',
    title: 'CBSE Secondary Curriculum',
    body: 'Structured co-educational schooling aligned with the Central Board of Secondary Education (Affiliation No. 331075) up to Class 10.',
  },
  {
    index: '02',
    title: 'Disclosed Faculty Strength',
    body: '44 teaching and specialist staff listed in mandatory disclosures—21 PRT, 21 TGT, 1 Special Educator, and 1 Wellness Counsellor.',
  },
  {
    index: '03',
    title: 'Digital Smart Learning',
    body: 'Centralized projectors, digital display aids, sound systems, and computer-based teaching patterns highlighted on annexian.in.',
  },
  {
    index: '04',
    title: 'Student & Parent Portal',
    body: 'Dedicated online zones enabling families to follow daily homework, holiday assignments, class notes, and results.',
  },
  {
    index: '05',
    title: 'Co-Curricular Participation',
    body: 'Spaces and programming covering outdoor sports, indoor games, debates, quizzes, cultural programs, and exhibitions.',
  },
  {
    index: '06',
    title: 'Supervised Campus Safety',
    body: 'Campus CCTV surveillance and functional school transport connecting the NH-22 corridor around Daulatpur Chowk, Hajipur.',
  },
];

export const FACILITIES_LIST = [
  {
    id: 'classrooms',
    title: 'Smart Classrooms',
    detail: '38 ventilated classrooms (per directory/disclosure records) supported by digital teaching aids, projectors, and sound systems.',
    photoId: 'gal-classroom-real',
  },
  {
    id: 'library',
    title: 'Library & Learning Resources',
    detail: 'Dedicated school library and reading space supporting CBSE curriculum study and reference reading.',
    photoId: 'gal-library-slot',
  },
  {
    id: 'labs',
    title: 'Science & Computer Laboratories',
    detail: 'Practical laboratory facilities for Physics, Chemistry, Biology, and computer-based education aligned with secondary coursework.',
    photoId: 'gal-labs-slot',
  },
  {
    id: 'sports',
    title: 'Sports & Physical Education',
    detail: 'Playground provisions supporting cricket, badminton, football, athletics, and indoor games.',
    photoId: 'gal-sports-slot',
  },
  {
    id: 'transport',
    title: 'Transport & NH-22 Access',
    detail: 'Functional school transport system situated along Daulatpur Chowk, Hajipur–Muzaffarpur Road (NH-22).',
    photoId: 'gal-campus-slot',
  },
  {
    id: 'events',
    title: 'Auditorium & Activity Spaces',
    detail: 'Event spaces supporting assemblies, award ceremonies, debates, quizzes, and cultural celebrations.',
    photoId: 'gal-event-real',
  },
];

export const DISCLOSURE_DOCUMENTS = [
  { code: 'A1', label: 'Trust Deed', group: 'Statutory', note: 'Listed on annexian.in Mandatory Public Disclosure' },
  { code: 'A2', label: 'Building Safety Certificate', group: 'Statutory', note: 'Inspect latest signed PDF at annexian.in / school office' },
  { code: 'A3', label: 'Fire Safety Certificate', group: 'Statutory', note: 'Inspect latest signed PDF at annexian.in / school office' },
  { code: 'A4', label: 'Water & Sanitation Certificate', group: 'Statutory', note: 'Listed on annexian.in Mandatory Public Disclosure' },
  { code: 'A5', label: 'RTE NOC & State / UT NOC', group: 'Statutory', note: 'Right to Education and state clearances referenced' },
  { code: 'A6', label: 'CBSE Grant / Affiliation Letter', group: 'Statutory', note: 'Affiliation No. 331075 (Secondary level)' },
  { code: 'A7', label: 'Self-Affidavit & Room-wise Summary', group: 'Statutory', note: '38 classrooms across approx. 8,457 sq. m. campus' },
  { code: 'B1', label: 'Fee Structure & Academic Calendar', group: 'Academics', note: 'Confirm current session circular directly with office' },
  { code: 'B2', label: 'School Management Committee (SMC)', group: 'Academics', note: 'Governance committee listing referenced in disclosures' },
  { code: 'B3', label: 'Teachers-in-Position Roster', group: 'Academics', note: '21 PRT · 21 TGT · 0 PGT · 1 Special Ed · 1 Counsellor' },
];

export const FAQS = [
  {
    q: 'What board is Annex Global School affiliated with?',
    a: 'Annex Global School is affiliated with the Central Board of Secondary Education (CBSE) at the Secondary level (up to Class 10). Its Affiliation Number is 331075 and School Code is 066819.',
  },
  {
    q: 'Where is the campus located?',
    a: 'The school is located at Daulatpur Chowk, Daulatpur Deoria, NH-22 (Hajipur–Muzaffarpur Road), Hajipur, Vaishali, Bihar – 844102 (coordinates 25.73071° N, 85.24233° E).',
  },
  {
    q: 'What grade levels are currently offered?',
    a: 'Published CBSE affiliation and staffing records (21 PRT, 21 TGT, 0 PGT) indicate co-educational schooling up to the Secondary level (Class 10). Please confirm current Nursery–Class 10 seat availability with the admissions desk.',
  },
  {
    q: 'How can I verify official fees and admission dates?',
    a: 'This site deliberately avoids publishing unverified fee schedules or deadlines. Call the Admissions Desk at +91 9931060063 or +91 7717738500, or visit the campus office for the signed session circular.',
  },
  {
    q: 'Does the school provide transport and digital learning tools?',
    a: 'Yes. Official site records highlight a functional transport system, smart classroom equipment (projectors, digital displays, sound systems), library, science and computer labs, and campus CCTV surveillance.',
  },
  {
    q: 'How do parents and students check homework and results?',
    a: 'Enrolled families use the Student Zone and Parents Zone login portal on the official website (www.annexian.in) for daily homework, holiday homework, class notes, and results.',
  },
  {
    q: 'Are all photos shown on this redesigned website real?',
    a: 'Only verified photographs explicitly labeled as "Actual school photo" represent the real campus. Missing photography slots are left intentionally marked as placeholders rather than filled with unrelated stock images, and can be replaced with school-owned photos in the Gallery or Admin Console.',
  },
];

export const OFFICIAL_DIRECTORY_NOTE = {
  portalUrl: 'https://www.annexian.in',
  parentOrgUrl: 'https://www.annexeducation.org',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Annex+Global+School+Daulatpur+Chowk+Hajipur+Vaishali+Bihar',
  osmEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=85.22833%2C25.72171%2C85.25633%2C25.73971&layer=mapnik&marker=25.73071%2C85.24233',
  osmDirectionsUrl: 'https://www.openstreetmap.org/directions?to=25.73071%2C85.24233#map=16/25.73071/85.24233',
};
