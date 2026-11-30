'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Archive,
  Briefcase,
  Building2,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Globe,
  Home,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Mail,
  Menu,
  Shield,
  User,
  X,
} from 'lucide-react';
import type { AdminUser } from '@/lib/auth';
import type { ArchiveRecord, CaseStudyRecord, ContactInquiry } from '@/lib/cms';
import { useTheme } from '@/components/ThemeProvider';
import AuthScreen from './AuthScreen';
import { ArchiveManager, CaseStudiesManager } from './ProjectsManager';
import {
  AboutEditor,
  BrandsEditor,
  ContactAndPrivacyEditor,
  ExperienceEditor,
  ExpertiseAndInsightsEditor,
  GlobalEditor,
  HomeEditor,
  WorkPageEditor,
} from './PagesManager';
import {
  AccountSecurityManager,
  InquiriesManager,
  MediaLibraryManager,
} from './InboxAndMedia';

type TabId =
  | 'overview'
  | 'case-studies'
  | 'archive'
  | 'home'
  | 'work'
  | 'brands'
  | 'experience'
  | 'about'
  | 'expertise-insights'
  | 'contact-privacy'
  | 'global'
  | 'inquiries'
  | 'media'
  | 'security';

interface AdminShellProps {
  initialInitialized: boolean;
  initialUser: AdminUser | null;
  envPasswordMode?: boolean;
}

export default function AdminShell({
  initialInitialized,
  initialUser,
  envPasswordMode = false,
}: AdminShellProps) {
  const { theme, setTheme } = useTheme();
  const [initialized, setInitialized] = useState(initialInitialized);
  const [user, setUser] = useState<AdminUser | null>(initialUser);
  const [tab, setTab] = useState<TabId>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [caseStudies, setCaseStudies] = useState<CaseStudyRecord[]>([]);
  const [archive, setArchive] = useState<ArchiveRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [toast, setToast] = useState<{ msg: string; error?: boolean } | null>(null);

  const showToast = useCallback((msg: string, error?: boolean) => {
    setToast({ msg, error });
    setTimeout(() => setToast(null), 3400);
  }, []);

  const loadCoreData = useCallback(async () => {
    const [csRes, archRes, inqRes] = await Promise.all([
      fetch('/api/admin/case-studies'),
      fetch('/api/admin/archive'),
      fetch('/api/admin/inquiries'),
    ]);
    if (csRes.ok) {
      const d = await csRes.json();
      setCaseStudies(d.items || []);
    }
    if (archRes.ok) {
      const d = await archRes.json();
      setArchive(d.items || []);
    }
    if (inqRes.ok) {
      const d = await inqRes.json();
      setInquiries(d.items || []);
    }
  }, []);

  useEffect(() => {
    if (user) loadCoreData();
  }, [user, loadCoreData]);

  async function handleLogout() {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    setUser(null);
  }

  if (!user) {
    return (
      <AuthScreen
        initialized={initialized}
        onAuthenticated={(u) => {
          setInitialized(true);
          setUser(u);
        }}
      />
    );
  }

  const unreadCount = inquiries.filter((i) => i.status === 'new').length;

  const navGroups: {
    label: string;
    items: { id: TabId; label: string; icon: React.ReactNode; badge?: number }[];
  }[] = [
    {
      label: 'Studio',
      items: [
        { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={16} /> },
        { id: 'inquiries', label: 'Inquiries Inbox', icon: <Inbox size={16} />, badge: unreadCount || undefined },
        { id: 'media', label: 'Media Library', icon: <ImageIcon size={16} /> },
      ],
    },
    {
      label: 'Projects',
      items: [
        { id: 'case-studies', label: 'Case Studies', icon: <FolderKanban size={16} /> },
        { id: 'archive', label: 'Portfolio Archive', icon: <Archive size={16} /> },
      ],
    },
    {
      label: 'Pages & Content',
      items: [
        { id: 'home', label: 'Home Page', icon: <Home size={16} /> },
        { id: 'work', label: 'Work Page', icon: <FolderKanban size={16} /> },
        { id: 'brands', label: 'Brands & Markets', icon: <Building2 size={16} /> },
        { id: 'experience', label: 'Experience & Roles', icon: <Briefcase size={16} /> },
        { id: 'about', label: 'About Page', icon: <User size={16} /> },
        { id: 'expertise-insights', label: 'Expertise & Insights', icon: <Lightbulb size={16} /> },
        { id: 'contact-privacy', label: 'Contact & Privacy', icon: <Mail size={16} /> },
      ],
    },
    {
      label: 'System',
      items: [
        { id: 'global', label: 'Global & Branding', icon: <Globe size={16} /> },
        { id: 'security', label: 'Password & Security', icon: <Shield size={16} /> },
      ],
    },
  ];

  const activeTitle =
    navGroups.flatMap((g) => g.items).find((i) => i.id === tab)?.label ?? 'Admin';

  return (
    <div className="adm-shell">
      <aside className={`adm-sidebar${sidebarOpen ? ' open' : ''}`}>
        <div className="adm-brand">
          <Link href="/" className="adm-brand-title">
            MICHAEL<span>.</span>MEDHAT
          </Link>
        </div>

        {navGroups.map((group) => (
          <div key={group.label} className="adm-nav-group">
            <div className="adm-nav-label">{group.label}</div>
            {group.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`adm-nav-btn${tab === item.id ? ' active' : ''}`}
                onClick={() => {
                  setTab(item.id);
                  setSidebarOpen(false);
                }}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge ? <span className="adm-nav-pill">{item.badge}</span> : null}
              </button>
            ))}
          </div>
        ))}

        <div className="adm-sidebar-foot">
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={handleLogout}>
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="adm-main">
        <header className="adm-topbar">
          <div className="adm-topbar-left">
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm adm-mobile-menu"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
            <div>
              <h1>{activeTitle}</h1>
            </div>
          </div>

          <div className="adm-topbar-actions">
            <div aria-label="Color palette" className="theme-pills">
              <button
                type="button"
                data-theme-button="navy"
                aria-pressed={theme === 'navy' ? 'true' : 'false'}
                onClick={() => setTheme('navy')}
              >
                NAVY
              </button>
              <button
                type="button"
                data-theme-button="forest"
                aria-pressed={theme === 'forest' ? 'true' : 'false'}
                onClick={() => setTheme('forest')}
              >
                FOREST
              </button>
            </div>
            <Link href="/" target="_blank" className="adm-btn adm-btn-ghost adm-btn-sm">
              <ExternalLink size={14} />
              View Live Site
            </Link>
          </div>
        </header>

        <div className="adm-content">
          {tab === 'overview' && (
            <div>
              <div className="adm-grid-4" style={{ marginBottom: 22 }}>
                <div className="adm-stat-card">
                  <strong>{caseStudies.length}</strong>
                  <span>Case Studies</span>
                </div>
                <div className="adm-stat-card">
                  <strong>{archive.length}</strong>
                  <span>Archive Entries</span>
                </div>
                <div className="adm-stat-card">
                  <strong>{caseStudies.filter((c) => c.featuredOnHome).length}</strong>
                  <span>Featured on Home</span>
                </div>
                <div className="adm-stat-card">
                  <strong>{unreadCount}</strong>
                  <span>Unread Inquiries</span>
                </div>
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <div>
                    <h2 className="adm-card-title">Quick Actions</h2>
                    <p className="adm-card-desc">
                      Jump straight into creating projects, uploading photography, or updating pages.
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="adm-btn" onClick={() => setTab('case-studies')}>
                    <FolderKanban size={15} /> Manage Case Studies
                  </button>
                  <button type="button" className="adm-btn adm-btn-ghost" onClick={() => setTab('archive')}>
                    <Archive size={15} /> Manage Portfolio Archive
                  </button>
                  <button type="button" className="adm-btn adm-btn-ghost" onClick={() => setTab('home')}>
                    <Home size={15} /> Edit Home Page
                  </button>
                  <button type="button" className="adm-btn adm-btn-ghost" onClick={() => setTab('brands')}>
                    <Building2 size={15} /> Edit Brands &amp; Logos
                  </button>
                  <button type="button" className="adm-btn adm-btn-ghost" onClick={() => setTab('media')}>
                    <ImageIcon size={15} /> Open Media Library
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'case-studies' && (
            <CaseStudiesManager items={caseStudies} onReload={loadCoreData} onToast={showToast} />
          )}
          {tab === 'archive' && (
            <ArchiveManager items={archive} onReload={loadCoreData} onToast={showToast} />
          )}
          {tab === 'home' && <HomeEditor onToast={showToast} />}
          {tab === 'work' && <WorkPageEditor onToast={showToast} />}
          {tab === 'brands' && <BrandsEditor onToast={showToast} />}
          {tab === 'experience' && <ExperienceEditor onToast={showToast} />}
          {tab === 'about' && <AboutEditor onToast={showToast} />}
          {tab === 'expertise-insights' && <ExpertiseAndInsightsEditor onToast={showToast} />}
          {tab === 'contact-privacy' && <ContactAndPrivacyEditor onToast={showToast} />}
          {tab === 'global' && <GlobalEditor onToast={showToast} />}
          {tab === 'inquiries' && (
            <InquiriesManager items={inquiries} onReload={loadCoreData} onToast={showToast} />
          )}
          {tab === 'media' && <MediaLibraryManager onToast={showToast} />}
          {tab === 'security' && (
            <AccountSecurityManager envPasswordMode={envPasswordMode} onToast={showToast} />
          )}
        </div>
      </div>

      {toast && (
        <div className={`adm-toast${toast.error ? ' error' : ''}`} role="status">
          <CheckCircle2 size={16} />
          <span>{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
