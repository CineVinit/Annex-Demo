import { useState, type FormEvent } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface EnquiryFormProps {
  kind: 'Admission' | 'Contact';
}

export function EnquiryForm({ kind }: EnquiryFormProps) {
  const { submitEnquiry, profile } = useSite();
  const [name, setName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [grade, setGrade] = useState('Class 1');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/[^\d]/g, '');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (kind === 'Admission' && !studentName.trim()) {
      setError('Please enter the student name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    submitEnquiry({
      kind,
      name: name.trim(),
      studentName: kind === 'Admission' ? studentName.trim() : undefined,
      grade: kind === 'Admission' ? grade : undefined,
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    setName('');
    setStudentName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-paper border border-rule rounded-xl p-6 sm:p-8 shadow-xs">
      <h2 className="font-display text-2xl font-medium text-navy">
        {kind === 'Admission' ? 'Admission Enquiry Form' : 'Send a Message'}
      </h2>
      <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
        {kind === 'Admission'
          ? 'Submit your enquiry below. In this preview, records are stored locally in the Admin Console—please confirm directly by phone for active session admissions.'
          : 'Write to the school office or call the campus desk directly for immediate assistance.'}
      </p>

      {submitted && (
        <div
          role="status"
          className="mt-5 p-4 rounded-lg bg-mist border border-rule flex items-start gap-3 text-sm text-navy"
        >
          <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Enquiry recorded in local preview</p>
            <p className="mt-1 text-xs text-ink-secondary leading-relaxed">
              This form saves to browser storage and is visible inside the Admin Preview
              console. For a live response, call{' '}
              <a
                href={`tel:${profile.admissionsPhonePrimary.replace(/\s+/g, '')}`}
                className="font-mono text-navy underline underline-offset-2"
              >
                {profile.admissionsPhonePrimary}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div className={kind === 'Admission' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : ''}>
          <div>
            <label
              htmlFor={`${kind}-name`}
              className="block text-sm font-medium text-navy mb-1.5"
            >
              {kind === 'Admission' ? 'Parent / Guardian Name' : 'Full Name'}
            </label>
            <input
              id={`${kind}-name`}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter full name"
              className="w-full px-3.5 py-2.5 text-sm rounded-md border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-navy"
            />
          </div>

          {kind === 'Admission' && (
            <div>
              <label
                htmlFor="admission-student-name"
                className="block text-sm font-medium text-navy mb-1.5"
              >
                Student Name
              </label>
              <input
                id="admission-student-name"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Child's full name"
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-navy"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {kind === 'Admission' && (
            <div>
              <label
                htmlFor="admission-grade"
                className="block text-sm font-medium text-navy mb-1.5"
              >
                Class Seeking Admission
              </label>
              <select
                id="admission-grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-navy cursor-pointer"
              >
                {[
                  'Nursery',
                  'LKG',
                  'UKG',
                  'Class 1',
                  'Class 2',
                  'Class 3',
                  'Class 4',
                  'Class 5',
                  'Class 6',
                  'Class 7',
                  'Class 8',
                  'Class 9',
                  'Class 10',
                ].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor={`${kind}-phone`}
              className="block text-sm font-medium text-navy mb-1.5"
            >
              Mobile Number
            </label>
            <input
              id={`${kind}-phone`}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full px-3.5 py-2.5 text-sm rounded-md border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-navy"
            />
          </div>

          <div className={kind === 'Admission' ? 'sm:col-span-2' : ''}>
            <label
              htmlFor={`${kind}-email`}
              className="block text-sm font-medium text-navy mb-1.5"
            >
              Email Address (optional)
            </label>
            <input
              id={`${kind}-email`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 text-sm rounded-md border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-navy"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`${kind}-message`}
            className="block text-sm font-medium text-navy mb-1.5"
          >
            Message / Questions (optional)
          </label>
          <textarea
            id={`${kind}-message`}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your questions regarding seat availability, transport routes, or campus visits."
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-rule bg-paper text-ink focus-visible:outline-2 focus-visible:outline-navy resize-y"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md transition-colors cursor-pointer"
          >
            {kind === 'Admission' ? 'Submit Admission Enquiry' : 'Send Message'}
          </button>

          <a
            href={`tel:${profile.admissionsPhonePrimary.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-secondary hover:text-navy transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>{profile.admissionsPhonePrimary}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
