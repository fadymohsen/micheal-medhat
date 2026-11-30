'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  hint?: string;
}

interface BrandedSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: (string | SelectOption)[];
  placeholder?: string;
  searchable?: boolean;
  allowCustom?: boolean;
}

export default function BrandedSelect({
  value,
  onChange,
  options,
  placeholder = 'Select option…',
  searchable = false,
  allowCustom = false,
}: BrandedSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);

  const normalized: SelectOption[] = options.map((o) =>
    typeof o === 'string' ? { value: o, label: o } : o
  );

  const selected = normalized.find((o) => o.value === value);

  const filtered = normalized.filter((o) =>
    o.label.toLowerCase().includes(search.trim().toLowerCase())
  );

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="adm-select" ref={rootRef}>
      <button
        type="button"
        className={`adm-select-trigger${open ? ' open' : ''}`}
        aria-expanded={open}
        onClick={() => {
          setOpen((v) => !v);
          setSearch('');
        }}
      >
        <span style={{ color: value ? 'var(--ink)' : 'var(--muted)' }}>
          {selected?.label || value || placeholder}
        </span>
        <ChevronDown
          size={16}
          style={{
            color: 'var(--accent)',
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.16s ease',
            flexShrink: 0,
          }}
        />
      </button>

      {open && (
        <div className="adm-select-menu" role="listbox">
          {(searchable || allowCustom) && (
            <input
              type="text"
              className="adm-select-search"
              placeholder={allowCustom ? 'Filter or type custom value…' : 'Search…'}
              value={search}
              autoFocus
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && allowCustom && search.trim()) {
                  e.preventDefault();
                  onChange(search.trim());
                  setOpen(false);
                }
              }}
            />
          )}

          {filtered.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={opt.value === value}
              className={`adm-select-option${opt.value === value ? ' selected' : ''}`}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              <span>
                {opt.label}
                {opt.hint && (
                  <small style={{ marginLeft: 8, color: 'var(--muted)', fontSize: '0.72rem' }}>
                    {opt.hint}
                  </small>
                )}
              </span>
              {opt.value === value && <Check size={15} />}
            </button>
          ))}

          {allowCustom &&
            search.trim() &&
            !normalized.some((o) => o.value.toLowerCase() === search.trim().toLowerCase()) && (
              <button
                type="button"
                className="adm-select-option"
                onClick={() => {
                  onChange(search.trim());
                  setOpen(false);
                }}
              >
                <span>Use &ldquo;{search.trim()}&rdquo;</span>
              </button>
            )}

          {filtered.length === 0 && !allowCustom && (
            <div style={{ padding: '10px', fontSize: '0.8rem', color: 'var(--muted)' }}>
              No matching options
            </div>
          )}
        </div>
      )}
    </div>
  );
}
