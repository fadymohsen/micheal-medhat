import type { Metadata } from 'next';
import { getAdminSession, hasAnyAdminUser, isEnvPasswordMode } from '@/lib/auth';
import { hasDatabase } from '@/lib/db';
import AdminShell from '@/components/admin/AdminShell';
import './admin.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Studio Admin — Michael Medhat',
  robots: 'noindex,nofollow',
};

export default async function AdminPage() {
  if (!hasDatabase()) {
    return (
      <div className="adm-auth-wrap">
        <div className="adm-auth-card">
          <h1>Database Not Connected</h1>
          <p style={{ color: 'var(--muted)' }}>
            Configure <code>DATABASE_URL</code> and <code>BLOB_READ_WRITE_TOKEN</code> in{' '}
            <code>.env</code> to activate the Studio Admin Panel.
          </p>
        </div>
      </div>
    );
  }

  let initialized = false;
  let user = null;
  try {
    [initialized, user] = await Promise.all([hasAnyAdminUser(), getAdminSession()]);
  } catch (err) {
    return (
      <div className="adm-auth-wrap">
        <div className="adm-auth-card">
          <h1>Database Connection Error</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.86rem' }}>
            Could not connect to PostgreSQL: {(err as Error).message}
          </p>
        </div>
      </div>
    );
  }

  return (
    <AdminShell
      initialInitialized={initialized}
      initialUser={user}
      envPasswordMode={isEnvPasswordMode()}
    />
  );
}
