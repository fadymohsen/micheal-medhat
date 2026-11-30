'use client';

import { useRef, useState } from 'react';
import { FolderOpen, Image as ImageIcon, Loader2, Trash2, Upload, X } from 'lucide-react';
import { assetSrc } from '@/lib/data';

interface BlobItem {
  url: string;
  pathname: string;
  size: number;
}

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  onToast?: (msg: string, isError?: boolean) => void;
}

export default function ImageField({
  label,
  value,
  onChange,
  folder = 'portfolio',
  onToast,
}: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [blobs, setBlobs] = useState<BlobItem[]>([]);
  const [loadingBlobs, setLoadingBlobs] = useState(false);

  async function handleFile(file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        onToast?.(data.error || 'Upload failed', true);
        return;
      }
      onChange(data.url);
      onToast?.('Photo uploaded to Vercel Blob');
    } catch {
      onToast?.('Upload failed — check connection', true);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  async function openPicker() {
    setPickerOpen(true);
    setLoadingBlobs(true);
    try {
      const res = await fetch('/api/admin/upload');
      const data = await res.json();
      if (data.ok) setBlobs(data.blobs || []);
    } finally {
      setLoadingBlobs(false);
    }
  }

  return (
    <div className="adm-field">
      <label>{label}</label>
      <div
        className="adm-img-field"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
      >
        <div className="adm-img-preview">
          {value ? (
            <img src={assetSrc(value)} alt={label} />
          ) : (
            <ImageIcon size={22} />
          )}
        </div>

        <div className="adm-img-controls">
          <input
            type="text"
            className="adm-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste URL, /assets/..., or upload a photo"
          />
          <div className="adm-img-actions">
            <input
              ref={inputRef}
              type="file"
              accept="image/webp,image/png,image/jpeg,image/gif,image/avif"
              style={{ display: 'none' }}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
            <button
              type="button"
              className="adm-btn adm-btn-sm"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? <Loader2 size={14} /> : <Upload size={14} />}
              {uploading ? 'Uploading…' : 'Upload Photo'}
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              onClick={openPicker}
            >
              <FolderOpen size={14} />
              Media Library
            </button>
            {value && (
              <button
                type="button"
                className="adm-btn adm-btn-danger adm-btn-sm"
                onClick={() => onChange('')}
              >
                <Trash2 size={14} />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {pickerOpen && (
        <div className="adm-modal-backdrop" onClick={() => setPickerOpen(false)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-card-head">
              <div>
                <h3 className="adm-card-title">Vercel Blob Media Library</h3>
                <p className="adm-card-desc">Click any uploaded image to select it.</p>
              </div>
              <button
                type="button"
                className="adm-btn adm-btn-ghost adm-btn-sm"
                onClick={() => setPickerOpen(false)}
              >
                <X size={15} />
                Close
              </button>
            </div>
            {loadingBlobs ? (
              <p style={{ color: 'var(--muted)' }}>Loading media library…</p>
            ) : blobs.length === 0 ? (
              <p style={{ color: 'var(--muted)' }}>
                No uploaded images yet. Upload a photo to populate your Vercel Blob library.
              </p>
            ) : (
              <div className="adm-media-grid">
                {blobs.map((b) => (
                  <button
                    key={b.url}
                    type="button"
                    className="adm-media-tile"
                    style={{ textAlign: 'left', padding: 0 }}
                    onClick={() => {
                      onChange(b.url);
                      setPickerOpen(false);
                    }}
                  >
                    <img src={b.url} alt={b.pathname} loading="lazy" />
                    <div className="adm-media-tile-foot">
                      <small
                        style={{
                          fontSize: '0.7rem',
                          color: 'var(--muted)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {b.pathname}
                      </small>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
