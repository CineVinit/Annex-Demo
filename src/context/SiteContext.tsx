import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  INITIAL_GALLERY,
  INITIAL_NEWS,
  INITIAL_NOTICES,
  INITIAL_SCHOOL_PROFILE,
  PAGE_META,
  type EnquiryRecord,
  type GalleryPhoto,
  type NewsEventRecord,
  type NoticeRecord,
  type PageId,
  type SchoolProfile,
} from '../data/siteData';

const STORAGE_KEYS = {
  profile: 'annexian_v2_profile',
  notices: 'annexian_v2_notices',
  news: 'annexian_v2_news',
  enquiries: 'annexian_v2_enquiries',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function pageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const match = (Object.keys(PAGE_META) as PageId[]).find((id) => {
    const clean = PAGE_META[id].path.replace(/^\//, '');
    return raw === id || raw === clean;
  });
  return match ?? 'home';
}

interface SiteContextValue {
  activePage: PageId;
  navigate: (page: PageId) => void;
  profile: SchoolProfile;
  updateProfile: (patch: Partial<SchoolProfile>) => void;
  gallery: GalleryPhoto[];
  uploadPhotoToSlot: (slotId: string, file: File) => void;
  addGalleryPhoto: (item: {
    title: string;
    category: GalleryPhoto['category'];
    caption: string;
    file: File;
  }) => void;
  notices: NoticeRecord[];
  addNotice: (item: Omit<NoticeRecord, 'id'>) => void;
  deleteNotice: (id: string) => void;
  news: NewsEventRecord[];
  addNews: (item: Omit<NewsEventRecord, 'id'>) => void;
  deleteNews: (id: string) => void;
  enquiries: EnquiryRecord[];
  submitEnquiry: (entry: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status'>) => void;
  updateEnquiryStatus: (id: string, status: EnquiryRecord['status']) => void;
  deleteEnquiry: (id: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [activePage, setActivePage] = useState<PageId>(() => pageFromHash());
  const [profile, setProfile] = useState<SchoolProfile>(() =>
    readStorage(STORAGE_KEYS.profile, INITIAL_SCHOOL_PROFILE)
  );
  const [notices, setNotices] = useState<NoticeRecord[]>(() =>
    readStorage(STORAGE_KEYS.notices, INITIAL_NOTICES)
  );
  const [news, setNews] = useState<NewsEventRecord[]>(() =>
    readStorage(STORAGE_KEYS.news, INITIAL_NEWS)
  );
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(() =>
    readStorage(STORAGE_KEYS.enquiries, [])
  );
  const [gallery, setGallery] = useState<GalleryPhoto[]>(INITIAL_GALLERY);
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => setActivePage(pageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = PAGE_META[activePage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activePage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore quota
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notices, JSON.stringify(notices));
    } catch {
      // ignore quota
    }
  }, [notices]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.news, JSON.stringify(news));
    } catch {
      // ignore quota
    }
  }, [news]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(enquiries));
    } catch {
      // ignore quota
    }
  }, [enquiries]);

  const navigate = useCallback((page: PageId) => {
    const targetHash = page === 'home' ? '#/' : `#${PAGE_META[page].path}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActivePage(page);
  }, []);

  const updateProfile = useCallback((patch: Partial<SchoolProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const uploadPhotoToSlot = useCallback((slotId: string, file: File) => {
    const url = URL.createObjectURL(file);
    objectUrlsRef.current.push(url);
    setGallery((prev) =>
      prev.map((item) =>
        item.id === slotId
          ? {
              ...item,
              src: url,
              verified: true,
              attribution: `Uploaded school photo (${file.name})`,
            }
          : item
      )
    );
  }, []);

  const addGalleryPhoto = useCallback(
    (item: {
      title: string;
      category: GalleryPhoto['category'];
      caption: string;
      file: File;
    }) => {
      const url = URL.createObjectURL(item.file);
      objectUrlsRef.current.push(url);
      const record: GalleryPhoto = {
        id: `gal-${Date.now()}`,
        title: item.title.trim(),
        category: item.category,
        caption: item.caption.trim() || item.title.trim(),
        attribution: `Uploaded school photo (${item.file.name})`,
        src: url,
        verified: true,
      };
      setGallery((prev) => [record, ...prev]);
    },
    []
  );

  const addNotice = useCallback((item: Omit<NoticeRecord, 'id'>) => {
    setNotices((prev) => [{ ...item, id: `n-${Date.now()}` }, ...prev]);
  }, []);

  const deleteNotice = useCallback((id: string) => {
    setNotices((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addNews = useCallback((item: Omit<NewsEventRecord, 'id'>) => {
    setNews((prev) => [{ ...item, id: `ev-${Date.now()}` }, ...prev]);
  }, []);

  const deleteNews = useCallback((id: string) => {
    setNews((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const submitEnquiry = useCallback(
    (entry: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status'>) => {
      const record: EnquiryRecord = {
        ...entry,
        id: `enq-${Date.now()}`,
        createdAt: new Date().toLocaleString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'New',
      };
      setEnquiries((prev) => [record, ...prev]);
    },
    []
  );

  const updateEnquiryStatus = useCallback(
    (id: string, status: EnquiryRecord['status']) => {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    },
    []
  );

  const deleteEnquiry = useCallback((id: string) => {
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <SiteContext.Provider
      value={{
        activePage,
        navigate,
        profile,
        updateProfile,
        gallery,
        uploadPhotoToSlot,
        addGalleryPhoto,
        notices,
        addNotice,
        deleteNotice,
        news,
        addNews,
        deleteNews,
        enquiries,
        submitEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
