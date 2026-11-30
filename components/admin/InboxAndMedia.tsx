'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { Copy, KeyRound, Mail, RefreshCw, Trash2, Upload } from 'lucide-react';
import type { ContactInquiry } from '@/lib/cms';
import BrandedSelect from './BrandedSelect';

// ─── Inquiries Inbox ─────────────────────────────────────────────────────────

export function InquiriesManager({
  items,
  onReload,
  onToast,
}: {
  items: ContactInquiry[];
  onReload: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [filter, setFilter] = useState('all');

  const filtered = items.filter((i) => filter === 'all' || i.status === filter);

  async function updateStatus(id: string, status: 'new' | 'read' | 'archived') {
    const res = await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      onToast(`Marked as ${status}`);
      await onReload();
    }
  }

  async function remove(id: string) {
    if (!window.confirm('Delete this inquiry?')) return;
    const res = await fetch('/api/admin/inquiries', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      onToast('Inquiry deleted');
      await onReload();
    }
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2 className="adm-card-title">Contact Inquiries ({items.length})</h2>
          <p className="adm-card-desc">Messages submitted through the Contact page form.</p>
        </div>
        <div style={{ width: 200 }}>
          <BrandedSelect
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All Inquiries' },
              { value: 'new', label: 'New / Unread' },
              { value: 'read', label: 'Read' },
              { value: 'archived', label: 'Archived' },
            ]}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No inquiries match this filter yet.</p>
      ) : (
        <div className="adm-list">
          {filtered.map((inq) => (
            <div key={inq.id} className="adm-subbox">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <div>
                  <strong style={{ fontSize: '0.96rem' }}>{inq.name}</strong>{' '}
                  <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>
                    &lt;{inq.email}&gt;{inq.company ? ` · ${inq.company}` : ''}
                  </span>
                  <div style={{ fontSize: '0.74rem', color: 'var(--muted)', marginTop: 2 }}>
                    {inq.opportunity} · {new Date(inq.createdAt).toLocaleString()}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 130 }}>
                    <BrandedSelect
                      value={inq.status}
                      onChange={(v) => updateStatus(inq.id, v as 'new' | 'read' | 'archived')}
                      options={[
                        { value: 'new', label: 'New' },
                        { value: 'read', label: 'Read' },
                        { value: 'archived', label: 'Archived' },
                      ]}
                    />
                  </div>
                  <a
                    href={`mailto:${inq.email}?subject=${encodeURIComponent(`Re: ${inq.opportunity}`)}`}
                    className="adm-btn adm-btn-ghost adm-btn-sm"
                  >
                    <Mail size={14} />
                    Reply
                  </a>
                  <button
                    type="button"
                    className="adm-btn adm-btn-danger adm-btn-sm"
                    onClick={() => remove(inq.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <p style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: '0.88rem' }}>{inq.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Vercel Blob Media Library ───────────────────────────────────────────────

interface BlobItem {
  url: string;
  pathname: string;
  size: number;
  uploadedAt: string;
}

export function MediaLibraryManager({
  onToast,
}: {
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [blobs, setBlobs] = useState<BlobItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/upload');
      const data = await res.json();
      if (data.ok) setBlobs(data.blobs || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function uploadFile(file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'library');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        onToast(data.error || 'Upload failed', true);
      } else {
        onToast('Image uploaded to Vercel Blob');
        await load();
      }
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  async function removeBlob(url: string) {
    if (!window.confirm('Delete this image permanently from Vercel Blob?')) return;
    const res = await fetch('/api/admin/upload', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });
    if (res.ok) {
      onToast('Deleted from Vercel Blob');
      await load();
    } else {
      onToast('Failed to delete image', true);
    }
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2 className="adm-card-title">Media Library ({blobs.length})</h2>
          <p className="adm-card-desc">
            Upload, copy URLs, or manage your uploaded portfolio images.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            ref={inputRef}
            type="file"
            accept="image/webp,image/png,image/jpeg,image/gif,image/avif"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadFile(f);
            }}
          />
          <button
            type="button"
            className="adm-btn adm-btn-ghost adm-btn-sm"
            onClick={load}
          >
            <RefreshCw size={14} />
            Refresh
          </button>
          <button
            type="button"
            className="adm-btn adm-btn-sm"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={14} />
            {uploading ? 'Uploading…' : 'Upload Image'}
          </button>
        </div>
      </div>

      {loading ? (
        <p style={{ color: 'var(--muted)' }}>Loading media library…</p>
      ) : blobs.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No images uploaded to Vercel Blob yet.</p>
      ) : (
        <div className="adm-media-grid">
          {blobs.map((b) => (
            <div key={b.url} className="adm-media-tile">
              <img src={b.url} alt={b.pathname} loading="lazy" />
              <div className="adm-media-tile-foot">
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost adm-btn-sm"
                  onClick={() => {
                    navigator.clipboard?.writeText(b.url);
                    onToast('URL copied to clipboard');
                  }}
                >
                  <Copy size={12} />
                  Copy
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-danger adm-btn-sm"
                  onClick={() => removeBlob(b.url)}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Account & Security ──────────────────────────────────────────────────────

export function AccountSecurityManager({
  envPasswordMode = false,
  onToast,
}: {
  envPasswordMode?: boolean;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  if (envPasswordMode) {
    return (
      <div className="adm-card" style={{ maxWidth: 560 }}>
        <div className="adm-card-head">
          <div>
            <h2 className="adm-card-title">Password &amp; Security</h2>
            <p className="adm-card-desc">
              Protected by your encrypted Vercel environment variable.
            </p>
          </div>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
          Your admin password is stored safely in the <code>ADMIN_PASSWORD</code> environment
          variable. To change it, update <code>ADMIN_PASSWORD</code> in your Vercel Project
          Settings (or local <code>.env</code>) and redeploy.
        </p>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      onToast('New passwords do not match.', true);
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/auth/account', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        onToast(data.error || 'Could not update password.', true);
        return;
      }
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onToast('Admin password updated.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="adm-card" style={{ maxWidth: 520 }}>
      <div className="adm-card-head">
        <div>
          <h2 className="adm-card-title">Change Admin Password</h2>
          <p className="adm-card-desc">
            Update the password used to unlock this admin panel.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="adm-field">
          <label>Current Password</label>
          <input
            className="adm-input"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </div>
        <div className="adm-field">
          <label>New Password (min 10 chars, letters + numbers)</label>
          <input
            className="adm-input"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <div className="adm-field">
          <label>Confirm New Password</label>
          <input
            className="adm-input"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="adm-btn" disabled={saving}>
          <KeyRound size={15} />
          {saving ? 'Updating…' : 'Update Password'}
        </button>
      </form>
    </div>
  );
}
