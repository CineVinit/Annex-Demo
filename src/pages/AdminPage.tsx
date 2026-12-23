import { useState, type FormEvent } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { useSite } from '../context/SiteContext';
import type { EnquiryRecord, NoticeRecord } from '../data/siteData';

type TabId = 'enquiries' | 'notices' | 'news' | 'gallery' | 'profile';

export function AdminPage() {
  const {
    profile,
    updateProfile,
    notices,
    addNotice,
    deleteNotice,
    news,
    addNews,
    deleteNews,
    gallery,
    uploadPhotoToSlot,
    enquiries,
    updateEnquiryStatus,
    deleteEnquiry,
  } = useSite();

  const [tab, setTab] = useState<TabId>('enquiries');

  // Notice composer
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCategory, setNoticeCategory] =
    useState<NoticeRecord['category']>('General');
  const [noticeSummary, setNoticeSummary] = useState('');

  // News composer
  const [newsType, setNewsType] = useState<'News' | 'Event'>('News');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsDate, setNewsDate] = useState('');
  const [newsSummary, setNewsSummary] = useState('');

  // Profile editor state
  const [savedMsg, setSavedMsg] = useState('');

  const handleAddNotice = (e: FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeSummary.trim()) return;
    addNotice({
      title: noticeTitle.trim(),
      category: noticeCategory,
      dateLabel: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      summary: noticeSummary.trim(),
    });
    setNoticeTitle('');
    setNoticeSummary('');
  };

  const handleAddNews = (e: FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSummary.trim()) return;
    addNews({
      type: newsType,
      title: newsTitle.trim(),
      dateLabel: newsDate.trim() || 'Draft Update',
      summary: newsSummary.trim(),
    });
    setNewsTitle('');
    setNewsDate('');
    setNewsSummary('');
  };

  return (
    <div>
      <PageBanner
        kicker="Administration"
        title="Content Management Preview"
        subtitle="Manage notices, news, gallery slots, school details, and submitted enquiries in live browser state."
      />

      <section className="py-12 lg:py-16 bg-mist min-h-[60vh]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <div className="bg-paper border border-gold/40 rounded-xl p-5 text-sm text-ink-secondary leading-relaxed">
            <strong className="text-navy">Local Preview Mode:</strong> Changes save inside
            your browser (<span className="font-mono">localStorage</span>) with no mock
            credentials or exposed secrets. Connect server-side authentication and a
            database before deploying this admin console publicly.
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-paper border border-rule rounded-lg w-fit">
            {(
              [
                ['enquiries', `Enquiries (${enquiries.length})`],
                ['notices', `Notices (${notices.length})`],
                ['news', `News & Events (${news.length})`],
                ['gallery', 'Gallery Slots'],
                ['profile', 'School Info'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`px-4 py-2 text-sm font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                  tab === id
                    ? 'bg-navy text-white'
                    : 'text-ink-secondary hover:text-navy'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'enquiries' && (
            <div className="bg-paper border border-rule rounded-xl overflow-hidden">
              {enquiries.length === 0 ? (
                <p className="p-8 text-sm text-ink-secondary">
                  No enquiries submitted yet. Submit the Admission or Contact form to see
                  entries appear here.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px] text-sm">
                    <thead>
                      <tr className="bg-mist border-b border-rule text-xs uppercase tracking-wider text-ink-muted">
                        <th className="py-3 px-4 font-medium">Type</th>
                        <th className="py-3 px-4 font-medium">Name</th>
                        <th className="py-3 px-4 font-medium">Contact</th>
                        <th className="py-3 px-4 font-medium">Status</th>
                        <th className="py-3 px-4 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule">
                      {enquiries.map((item) => (
                        <tr key={item.id}>
                          <td className="py-3.5 px-4 font-medium text-navy">
                            {item.kind}
                            {item.grade ? ` · ${item.grade}` : ''}
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="text-navy font-medium">{item.name}</p>
                            {item.studentName && (
                              <p className="text-xs text-ink-muted">
                                Student: {item.studentName}
                              </p>
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-ink-secondary">
                            <p>{item.phone}</p>
                            {item.email && <p>{item.email}</p>}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                updateEnquiryStatus(
                                  item.id,
                                  e.target.value as EnquiryRecord['status']
                                )
                              }
                              className="px-2.5 py-1 text-xs border border-rule rounded bg-paper cursor-pointer"
                            >
                              <option value="New">New</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Contacted">Contacted</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => deleteEnquiry(item.id)}
                              aria-label="Delete enquiry"
                              className="p-1.5 text-ink-muted hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'notices' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleAddNotice}
                className="lg:col-span-5 bg-paper border border-rule rounded-xl p-6 space-y-4 h-fit"
              >
                <h2 className="font-display text-xl font-medium text-navy">
                  Publish Notice
                </h2>
                <input
                  type="text"
                  required
                  value={noticeTitle}
                  onChange={(e) => setNoticeTitle(e.target.value)}
                  placeholder="Notice title"
                  className="w-full px-3.5 py-2 text-sm border border-rule rounded-md"
                />
                <select
                  value={noticeCategory}
                  onChange={(e) =>
                    setNoticeCategory(e.target.value as NoticeRecord['category'])
                  }
                  className="w-full px-3.5 py-2 text-sm border border-rule rounded-md cursor-pointer"
                >
                  <option value="General">General</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Academic">Academic</option>
                  <option value="Disclosure">Disclosure</option>
                </select>
                <textarea
                  rows={3}
                  required
                  value={noticeSummary}
                  onChange={(e) => setNoticeSummary(e.target.value)}
                  placeholder="Notice summary…"
                  className="w-full px-3.5 py-2 text-sm border border-rule rounded-md"
                />
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md cursor-pointer"
                >
                  Add Notice
                </button>
              </form>

              <div className="lg:col-span-7 divide-y divide-rule bg-paper border border-rule rounded-xl px-6">
                {notices.map((n) => (
                  <div key={n.id} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-gold font-semibold uppercase">
                        {n.category} · {n.dateLabel}
                      </p>
                      <p className="text-sm font-semibold text-navy mt-0.5">{n.title}</p>
                      <p className="text-xs text-ink-secondary mt-1">{n.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteNotice(n.id)}
                      aria-label="Delete notice"
                      className="p-1.5 text-ink-muted hover:text-red-700 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'news' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <form
                onSubmit={handleAddNews}
                className="lg:col-span-5 bg-paper border border-rule rounded-xl p-6 space-y-4 h-fit"
              >
                <h2 className="font-display text-xl font-medium text-navy">
                  Add News / Event
                </h2>
                <select
                  value={newsType}
                  onChange={(e) => setNewsType(e.target.value as 'News' | 'Event')}
                  className="w-full px-3.5 py-2 text-sm border border-rule rounded-md cursor-pointer"
                >
                  <option value="News">News</option>
                  <option value="Event">Event</option>
                </select>
                <input
                  type="text"
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder="Headline"
                  className="w-full px-3.5 py-2 text-sm border border-rule rounded-md"
                />
                <input
                  type="text"
                  value={newsDate}
                  onChange={(e) => setNewsDate(e.target.value)}
                  placeholder="Date label (optional)"
                  className="w-full px-3.5 py-2 text-sm border border-rule rounded-md"
                />
                <textarea
                  rows={3}
                  required
                  value={newsSummary}
                  onChange={(e) => setNewsSummary(e.target.value)}
                  placeholder="Summary…"
                  className="w-full px-3.5 py-2 text-sm border border-rule rounded-md"
                />
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-navy hover:bg-navy-soft rounded-md cursor-pointer"
                >
                  Publish Entry
                </button>
              </form>

              <div className="lg:col-span-7 divide-y divide-rule bg-paper border border-rule rounded-xl px-6">
                {news.map((item) => (
                  <div key={item.id} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-gold font-semibold uppercase">
                        {item.type} · {item.dateLabel}
                      </p>
                      <p className="text-sm font-semibold text-navy mt-0.5">{item.title}</p>
                      <p className="text-xs text-ink-secondary mt-1">{item.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteNews(item.id)}
                      aria-label="Delete news item"
                      className="p-1.5 text-ink-muted hover:text-red-700 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'gallery' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {gallery.map((slot) => (
                <div
                  key={slot.id}
                  className="bg-paper border border-rule rounded-xl p-4 flex flex-col gap-3"
                >
                  <div className="aspect-[16/10] rounded-lg overflow-hidden bg-mist border border-rule flex items-center justify-center">
                    {slot.src ? (
                      <img
                        src={slot.src}
                        alt={slot.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs text-ink-muted">No photo uploaded</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-navy truncate">
                        {slot.title}
                      </p>
                      <p className="text-xs text-ink-muted">{slot.category}</p>
                    </div>
                    <label className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-navy hover:bg-navy-soft rounded-md cursor-pointer shrink-0">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) uploadPhotoToSlot(slot.id, file);
                          e.currentTarget.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'profile' && (
            <div className="bg-paper border border-rule rounded-xl p-6 max-w-2xl space-y-4">
              <h2 className="font-display text-xl font-medium text-navy">
                Update School Information
              </h2>
              {[
                ['name', 'School Name'],
                ['admissionsPhonePrimary', 'Admissions Phone (Primary)'],
                ['officePhone', 'School Office Phone'],
                ['cbseEmail', 'Official CBSE Email'],
                ['generalEmail', 'General Inquiries Email'],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-ink-muted uppercase mb-1">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={profile[key as keyof typeof profile]}
                    onChange={(e) => {
                      updateProfile({ [key]: e.target.value });
                      setSavedMsg('Saved locally.');
                    }}
                    className="w-full px-3.5 py-2 text-sm border border-rule rounded-md"
                  />
                </div>
              ))}
              {savedMsg && <p className="text-xs text-navy font-medium">{savedMsg}</p>}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
