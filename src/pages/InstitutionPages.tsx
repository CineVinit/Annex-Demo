import { ArrowRight } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { PhotoFrame } from '../components/PhotoFrame';
import { useSite } from '../context/SiteContext';
import { STAFF_CADRES } from '../data/siteData';

export function AboutPage() {
  const { profile, gallery, uploadPhotoToSlot, navigate } = useSite();
  const exterior = gallery.find((p) => p.id === 'gal-exterior-slot') ?? gallery[0];

  const profileRows = [
    { label: 'Official Name', value: profile.name },
    { label: 'Portal Domain', value: profile.domain, mono: true },
    { label: 'Managing Entity', value: profile.management },
    { label: 'Board & Level', value: `${profile.board} · ${profile.level}` },
    { label: 'Affiliation Number', value: profile.affiliationNo, mono: true },
    { label: 'School Code', value: profile.schoolCode, mono: true },
    { label: 'Year Established', value: profile.established, mono: true },
    { label: 'Directors (Public MCA Record)', value: profile.directors },
    { label: 'Principal', value: `${profile.principalName} (${profile.principalQual})` },
    { label: 'Campus Area', value: profile.campusArea, mono: true },
    { label: 'Classrooms', value: profile.classroomCount, mono: true },
    { label: 'Campus Address', value: `${profile.address}, ${profile.cityLine}` },
  ];

  return (
    <div>
      <PageBanner
        kicker="About the School"
        title="Grounded education with clear standards"
        subtitle={`${profile.name} is a co-educational CBSE secondary school located along NH-22 in Hajipur, Vaishali, Bihar.`}
      />

      <section className="py-20 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5 text-base leading-relaxed text-ink-secondary">
            <h2 className="font-display text-3xl font-medium text-navy">
              Institutional overview
            </h2>
            <p>
              Established in <span className="font-mono text-navy">{profile.established}</span>{' '}
              under <strong className="text-navy font-medium">{profile.management}</strong>,{' '}
              {profile.name} serves students and families in the Hajipur and Vaishali
              region with a structured English-medium CBSE curriculum up to Class 10.
            </p>
            <p>
              The campus is positioned at Daulatpur Chowk on the Hajipur–Muzaffarpur Road
              (NH-22) and combines ventilated classrooms, digital smart-class aids,
              practical laboratories, a reading library, sports provisions, CCTV monitoring,
              and dedicated student/parent portal access via{' '}
              <span className="font-mono text-navy">annexian.in</span>.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('principal')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md cursor-pointer"
              >
                <span>Principal’s Message</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('vision')}
                className="px-5 py-2.5 text-sm font-medium text-navy border border-rule hover:bg-mist rounded-md cursor-pointer"
              >
                Vision & Mission
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PhotoFrame
              photo={exterior}
              aspectClass="aspect-[4/3]"
              onUpload={uploadPhotoToSlot}
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-mist">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl font-medium text-navy pb-8 border-b border-rule">
            Verified school profile
          </h2>
          <dl className="divide-y divide-rule border-b border-rule bg-paper rounded-xl px-6 sm:px-8 mt-6 border">
            {profileRows.map((row) => (
              <div
                key={row.label}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
              >
                <dt className="sm:col-span-4 text-xs uppercase tracking-wider text-ink-muted font-medium">
                  {row.label}
                </dt>
                <dd
                  className={`sm:col-span-8 text-sm text-navy ${
                    row.mono ? 'font-mono tabular-nums' : ''
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

export function PrincipalPage() {
  const { profile, gallery, uploadPhotoToSlot } = useSite();
  const eventPhoto = gallery.find((p) => p.id === 'gal-event-real') ?? gallery[1];

  return (
    <div>
      <PageBanner
        kicker="Academic Leadership"
        title="Principal’s Message"
        subtitle={`Office of ${profile.principalName}, Principal — ${profile.name}, Hajipur.`}
      />

      <section className="py-20 bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <PhotoFrame
              photo={eventPhoto}
              aspectClass="aspect-[4/3]"
              onUpload={uploadPhotoToSlot}
            />
            <div className="mt-6 border border-rule rounded-xl p-6 bg-mist">
              <p className="font-display text-xl font-medium text-navy">
                {profile.principalName}
              </p>
              <p className="mt-1 text-sm text-ink-secondary">{profile.principalQual}</p>
              <p className="mt-3 text-xs font-mono text-ink-muted">
                Principal’s Office: {profile.principalPhone}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 max-w-2xl space-y-5 text-base leading-relaxed text-ink-secondary">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Editorial Note
            </p>
            <h2 className="font-display text-3xl font-medium text-navy">
              Dedicated to disciplined, structured schooling
            </h2>
            <p>
              In keeping with strict authenticity standards, this redesigned page does not
              invent or paraphrase a personal quote on behalf of{' '}
              <strong className="text-navy font-medium">{profile.principalName}</strong>.
            </p>
            <p>
              Verified CBSE disclosure records confirm her appointment as Principal of{' '}
              {profile.name} (Affiliation No. {profile.affiliationNo}), holding M.Com,
              B.Ed, and a Doctorate in Education, overseeing academic delivery alongside
              44 disclosed educators and specialist support staff.
            </p>
            <div className="p-6 rounded-xl bg-mist border border-rule text-sm text-ink-secondary">
              <p className="font-semibold text-navy">
                Ready for official letter publication
              </p>
              <p className="mt-1.5 leading-relaxed">
                Replace this section with the signed Principal’s Message and official
                portrait supplied directly by the school office before publishing to{' '}
                <span className="font-mono text-navy">{profile.domain}</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function VisionPage() {
  const { profile, navigate } = useSite();

  const pillars = [
    {
      index: '01',
      title: 'Clear Foundational Learning',
      text: 'Build consistent literacy, numeracy, scientific reasoning, and reading habits in every classroom through the CBSE framework.',
    },
    {
      index: '02',
      title: 'Thoughtful Digital Integration',
      text: 'Pair classroom instruction with projectors, digital displays, computer education, and parent-accessible homework and notes.',
    },
    {
      index: '03',
      title: 'Character & Campus Discipline',
      text: 'Maintain a calm, CCTV-supervised, respectful co-educational environment that supports personal accountability and student well-being.',
    },
    {
      index: '04',
      title: 'Transparent Governance',
      text: 'Publish statutory CBSE disclosures, staffing structures, and clear office contact lines so families make informed decisions.',
    },
  ];

  return (
    <div>
      <PageBanner
        kicker="Vision & Mission"
        title="Principles guiding Annex Global School"
        subtitle={`Our guiding commitments as a co-educational CBSE institution managed by ${profile.management}.`}
      />

      <section className="py-20 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="border border-rule rounded-xl p-8 bg-mist">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Institutional Vision
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-navy">
              Building knowledge, character and confidence for a brighter tomorrow.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Nurturing capable, curious, and disciplined young learners in Hajipur and
              Vaishali through accessible modern education.
            </p>
          </div>

          <div className="border border-rule rounded-xl p-8 bg-navy text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
              Educational Mission
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-white">
              Structured academics backed by safety, tools, and care.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Delivering the CBSE secondary curriculum with smart-classroom aids,
              practical laboratories, co-curricular participation, and active home–school
              coordination.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-mist">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((item) => (
              <div key={item.index} className="bg-paper border border-rule rounded-xl p-7">
                <p className="font-mono text-xs text-gold font-medium">{item.index}</p>
                <h3 className="mt-2 font-display text-xl font-medium text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => navigate('academics')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-slate-blue underline underline-offset-8 decoration-gold cursor-pointer"
            >
              <span>Explore Academics</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AcademicsPage() {
  const { profile, gallery, uploadPhotoToSlot, navigate } = useSite();
  const classroom = gallery.find((p) => p.id === 'gal-classroom-real') ?? gallery[0];

  const stages = [
    {
      index: '01',
      title: 'Foundational & Primary Years',
      text: 'Early language, mathematics, environmental awareness, and structured classroom routines guided by 21 Primary Teachers (PRT).',
    },
    {
      index: '02',
      title: 'Middle School Foundation',
      text: 'Concept reinforcement across science, mathematics, social studies, languages, computer education, and co-curricular clubs.',
    },
    {
      index: '03',
      title: 'Secondary Classes (up to Class 10)',
      text: 'CBSE secondary curriculum supported by 21 Trained Graduate Teachers (TGT), lab practicals, periodic assessments, and Class X board readiness.',
    },
  ];

  return (
    <div>
      <PageBanner
        kicker="Academics"
        title="CBSE secondary curriculum & modern pedagogy"
        subtitle={`Structured teaching across ${profile.classroomCount} classrooms under Affiliation No. ${profile.affiliationNo}.`}
      />

      <section className="py-20 bg-paper border-b border-rule">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            {stages.map((s) => (
              <div key={s.index} className="pb-6 border-b border-rule last:border-b-0">
                <p className="font-mono text-xs text-gold font-medium">{s.index}</p>
                <h2 className="mt-1.5 font-display text-2xl font-medium text-navy">
                  {s.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <PhotoFrame
              photo={classroom}
              aspectClass="aspect-[4/3]"
              onUpload={uploadPhotoToSlot}
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-mist">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-paper border border-rule rounded-xl p-7">
            <h3 className="font-display text-xl font-medium text-navy">
              Learning Resources
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Smart-classroom projectors, audio-visual teaching aids, science labs,
              computer education lab, and a school library.
            </p>
          </div>
          <div className="bg-paper border border-rule rounded-xl p-7">
            <h3 className="font-display text-xl font-medium text-navy">
              Digital Homework & Notes
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Students and parents review daily homework, holiday assignments, class notes,
              and results through the authenticated portal at annexian.in.
            </p>
          </div>
          <div className="bg-paper border border-rule rounded-xl p-7">
            <h3 className="font-display text-xl font-medium text-navy">
              Calendar & Examinations
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Official term schedules, assessment dates, and academic calendar PDFs are
              distributed through the school office and disclosure portal.
            </p>
            <button
              type="button"
              onClick={() => navigate('notices')}
              className="mt-4 text-xs font-semibold text-navy underline underline-offset-4 cursor-pointer"
            >
              View Notices & Disclosures
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function FacultyPage() {
  const { profile } = useSite();
  const total = STAFF_CADRES.reduce((sum, row) => sum + row.count, 0);

  return (
    <div>
      <PageBanner
        kicker="Faculty"
        title="Verified staffing structure"
        subtitle="Teaching cadre counts published through Annex Global School’s CBSE Mandatory Public Disclosure. No individual teacher names are invented."
      />

      <section className="py-20 bg-paper">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-rule rounded-xl p-7 bg-mist">
              <p className="text-xs uppercase tracking-widest text-ink-muted">Principal</p>
              <p className="mt-2 font-display text-xl font-medium text-navy">
                {profile.principalName}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">{profile.principalQual}</p>
            </div>
            <div className="border border-rule rounded-xl p-7 bg-mist">
              <p className="text-xs uppercase tracking-widest text-ink-muted">
                Total Disclosed Staff
              </p>
              <p className="mt-2 font-display text-3xl font-medium text-navy tabular-nums">
                {total}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Teaching and specialist support cadres
              </p>
            </div>
            <div className="border border-rule rounded-xl p-7 bg-mist">
              <p className="text-xs uppercase tracking-widest text-ink-muted">
                Teacher–Section Ratio
              </p>
              <p className="mt-2 font-display text-3xl font-medium text-navy tabular-nums">
                {profile.teacherRatio}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Reported in CBSE disclosure filing
              </p>
            </div>
          </div>

          <div className="overflow-x-auto border border-rule rounded-xl bg-paper">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-mist border-b border-rule text-xs uppercase tracking-wider text-ink-muted">
                  <th className="py-3.5 px-6 font-medium">Cadre</th>
                  <th className="py-3.5 px-6 font-medium text-right">Count</th>
                  <th className="py-3.5 px-6 font-medium">Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-sm">
                {STAFF_CADRES.map((row) => (
                  <tr key={row.cadre}>
                    <td className="py-4 px-6 font-medium text-navy">{row.cadre}</td>
                    <td className="py-4 px-6 text-right font-mono tabular-nums text-navy">
                      {row.count}
                    </td>
                    <td className="py-4 px-6 text-ink-secondary">{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-ink-muted max-w-2xl leading-relaxed">
            A full verified staff roster can be uploaded or published by the school
            administration once formal teacher consents and portraits are collected.
          </p>
        </div>
      </section>
    </div>
  );
}
